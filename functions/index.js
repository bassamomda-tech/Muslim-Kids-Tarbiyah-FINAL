/* ════════════════════════════════════════════════════════════════
   functions/index.js — secure cloud narration for the website.

   WHAT IT DOES
   • Receives { text, lang, gender, style } from the site.
   • Returns an MP3 URL of that text read aloud.
   • VOICE: Gemini text-to-speech (natural, warm, follows a style
     instruction such as "a calm storyteller for children"). If Gemini is
     not set up or fails, it falls back to the Google Cloud TTS voices, so
     the site never goes silent.
   • CACHES every clip in Firebase Storage keyed by a hash of
     voice+style+text, so each sentence is generated ONCE — replays are free.
   • The API key lives ONLY here on the server (a Firebase secret), never in
     the browser.

   SETUP (once): see functions/README.md → «Gemini voice».
     firebase functions:secrets:set GEMINI_API_KEY      (paste the AI Studio key)
     firebase deploy --only functions
   Optional settings (functions/.env): GEMINI_TTS_MODEL, GEMINI_VOICE_AR_F,
     GEMINI_VOICE_AR_M, GEMINI_VOICE_EN_F, GEMINI_VOICE_EN_M,
     TTS_DAILY_NEW (new clips/day, default 3000), TTS_IP_HOURLY (per visitor/hour, default 200)
   ════════════════════════════════════════════════════════════════ */
const { onRequest, onCall, HttpsError } = require('firebase-functions/v2/https');
const { defineSecret } = require('firebase-functions/params');
const admin = require('firebase-admin');
const crypto = require('crypto');
const tts = require('@google-cloud/text-to-speech');

admin.initializeApp();
const client = new tts.TextToSpeechClient();
const GEMINI_API_KEY = defineSecret('GEMINI_API_KEY');

/* Gemini voices (multilingual — they speak Arabic). Change in functions/.env to taste:
   warm/gentle female: Sulafat · Vindemiatrix · Achernar · Aoede     friendly male: Achird · Sadaltager · Iapetus · Charon */
const G = {
  model: process.env.GEMINI_TTS_MODEL || 'gemini-2.5-flash-preview-tts',   // the main model (its name is part of the saved-clip key)
  /* all the voice models to share the work (each has its own allowance); GEMINI_TTS_MODELS in functions/.env = comma list */
  models: (process.env.GEMINI_TTS_MODELS || [process.env.GEMINI_TTS_MODEL || 'gemini-2.5-flash-preview-tts',
    'gemini-3.8-flash-tts', 'gemini-3.1-flash-tts-preview', 'gemini-2.5-pro-preview-tts', 'gemini-3.8-flash-lite-tts'].join(','))
    .split(',').map((x) => x.trim()).filter(Boolean),
  ar: { female: process.env.GEMINI_VOICE_AR_F || 'Sulafat', male: process.env.GEMINI_VOICE_AR_M || 'Achird' },
  en: { female: process.env.GEMINI_VOICE_EN_F || 'Sulafat', male: process.env.GEMINI_VOICE_EN_M || 'Achird' },
};
/* How to read — an instruction to the voice model, it is not spoken */
const STYLE = {
  ar: {
    story:   'اقرأ النصّ التالي بالعربية الفصحى بصوتٍ دافئٍ هادئٍ حنون، كراوٍ يحكي قصّةً لطفلٍ قبل النوم، بنطقٍ واضحٍ صحيح ووقفاتٍ طبيعية، دون مبالغة:',
    podcast: 'اقرأ هذه الجملة بالعربية الفصحى بصوتٍ طبيعيٍّ ودود، كأنّك تتحدّث مع طفلٍ في حلقة بودكاست هادئة، بنطقٍ واضح وإيقاعٍ مريح:',
    ui:      'اقرأ بالعربية الفصحى بصوتٍ لطيفٍ واضحٍ هادئ:',
  },
  en: {
    story:   'Read the following in a warm, calm, gentle voice, like a storyteller reading to a child at bedtime, with clear pronunciation and natural pauses:',
    podcast: 'Say this in a natural, friendly voice, as if talking with a child in a calm podcast episode:',
    ui:      'Read this in a kind, clear, calm voice:',
  },
};
/* Arabic = Modern Standard Arabic (الفصحى) ONLY — never Egyptian or any other dialect.
   Said in English too, because the voice model follows English instructions most reliably. */
const FUSHA = 'Speak in Modern Standard Arabic (Fusha / العربية الفصحى) with classical pronunciation, exactly as written, including the diacritics. ' +
  'Do NOT use Egyptian or any other dialect or accent: pronounce ج as "j" (not "g"), ق as a true "q" (not a glottal stop), ث and ذ as interdental sounds (not "s"/"t" or "z"/"d"). ' +
  'تكلّم بالعربية الفصحى فقط، بلا لهجةٍ مصرية ولا أيّ لهجةٍ عامّية.';
/* Fallback: Google Cloud TTS (Wavenet / Neural2) */
const VOICES = {
  ar: {
    /* GOOGLE_VOICE_AR_F / _M in functions/.env can pick a newer Modern Standard Arabic voice
       (e.g. a «Chirp3-HD» ar-XA voice from the Cloud Text-to-Speech voice list) */
    /* Chirp 3 HD = Google's natural voices (high limits, used when Gemini is at its limit);
       if a Chirp voice is not available the older Wavenet voice is used automatically */
    female: { languageCode: 'ar-XA', name: process.env.GOOGLE_VOICE_AR_F || 'ar-XA-Chirp3-HD-Aoede', backup: 'ar-XA-Wavenet-D', pitch: 0, rate: 0.98 },
    male:   { languageCode: 'ar-XA', name: process.env.GOOGLE_VOICE_AR_M || 'ar-XA-Chirp3-HD-Charon', backup: 'ar-XA-Wavenet-C', pitch: 0, rate: 0.98 },
  },
  en: {
    female: { languageCode: 'en-US', name: 'en-US-Neural2-F', pitch: 0, rate: 1.0 },
    male:   { languageCode: 'en-US', name: 'en-US-Neural2-D', pitch: 0, rate: 1.0 },
  },
};
const MAX = 800;

/* Gemini returns raw 16-bit PCM (24 kHz, mono) → MP3 for small, phone-friendly files */
async function pcmToMp3(pcm, rate) {
  const { Mp3Encoder } = await import('@breezystack/lamejs');
  const enc = new Mp3Encoder(1, rate, 48)   /* 48 kbps mono. NOT 32: this encoder turns 24 kHz speech almost silent at 32 kbps */, s = new Int16Array(pcm.buffer, pcm.byteOffset, Math.floor(pcm.length / 2)), out = [];
  for (let i = 0; i < s.length; i += 1152) { const b = enc.encodeBuffer(s.subarray(i, i + 1152)); if (b.length) out.push(Buffer.from(b)); }
  const e = enc.flush(); if (e.length) out.push(Buffer.from(e));
  return Buffer.concat(out);
}
/* share of 50 ms slices that carry sound (louder than about -40 dB): normal speech ≈ 0.6–0.9 */
function voicedShare(pcm, rate) {
  const s = new Int16Array(pcm.buffer, pcm.byteOffset, Math.floor(pcm.length / 2)), w = Math.max(1, Math.round(rate / 20));
  let on = 0, all = 0;
  for (let i = 0; i + w <= s.length; i += w) {
    let e = 0; for (let k = i; k < i + w; k++) e += s[k] * s[k];
    all++; if (Math.sqrt(e / w) > 330) on++;
  }
  return all ? on / all : 0;
}
async function geminiSpeak(text, lang, gender, style, key, model) {
  model = model || G.model;
  const voice = G[lang][gender], prompt = (lang === 'ar' ? FUSHA + '\n' : '') + (STYLE[lang][style] || STYLE[lang].story) + '\n' + text;
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } },
    }),
    signal: AbortSignal.timeout(20000),   // a stuck request must not keep a child waiting
  });
  if (!r.ok) throw new Error('gemini http ' + r.status + ' ' + (await r.text()).slice(0, 300));
  const j = await r.json();
  const part = (((j.candidates || [])[0] || {}).content || {}).parts || [];
  const inline = (part.find((p) => p.inlineData) || {}).inlineData;
  if (!inline || !inline.data) throw new Error('gemini: no audio');
  const rate = parseInt(((inline.mimeType || '').match(/rate=(\d+)/) || [])[1], 10) || 24000;
  const pcm = Buffer.from(inline.data, 'base64');
  /* Gemini sometimes sends back a recording of the right length that is SILENT. Saved, it would be
     replayed to every child as a story that "plays" but makes no sound — so check before keeping it. */
  const spoken = voicedShare(pcm, rate);
  if (spoken < 0.15) throw new Error('gemini: silent audio (' + model + ', ' + (inline.mimeType || '?') + ', voiced ' + Math.round(spoken * 100) + '%)');
  return { mp3: await pcmToMp3(pcm, rate), id: 'gemini|' + model + '|' + voice + '|' + style };
}
async function googleSpeak(text, lang, gender) {
  const v = VOICES[lang][gender];
  const once = async (name) => {
    const [resp] = await client.synthesizeSpeech({
      input: { text },
      voice: { languageCode: v.languageCode, name },
      audioConfig: /Chirp/i.test(name) ? { audioEncoding: 'MP3' } : { audioEncoding: 'MP3', speakingRate: v.rate, pitch: v.pitch },   // Chirp voices take no pitch
    });
    return Buffer.from(resp.audioContent, 'base64');
  };
  try { return await once(v.name); }
  catch (e) { if (!v.backup || v.backup === v.name) throw e; console.warn('voice ' + v.name + ' unavailable, using ' + v.backup + ':', String(e.message).slice(0, 160)); v.name = v.backup; return once(v.backup); }
}

/* ═══ Protection for a public, busy site ═══════════════════════════════
   Replays of saved clips are always free and unlimited. Only NEW clips cost money, so only
   new clips are limited:
   • TTS_DAILY_NEW   (default 3000) new clips per day for the whole site
   • TTS_IP_HOURLY   (default 200)  new clips per hour from one visitor
   Over a limit the server answers 429 and the website reads with the device's own voice.
   warm-voices.js (run by you in Cloud Shell) proves it is you with a hash of the Gemini key,
   so preparing all the podcasts is not blocked by these limits.
   Counters live in Firestore (collection tts_limits); the website itself cannot read them. */
const modelPausedUntil = {};   // a Gemini model that is at its limit rests until this time (see narrate)
/* Each Gemini voice model has its OWN per-minute and daily allowance (Tier 1: 10 a minute each).
   Try the models in turn: one that is at its limit rests (1 min, or 30 min for the daily limit) and
   the next one speaks — same voice. Returns the MP3, or null if no model could speak within budgetMs. */
async function geminiMake(text, lang, gender, style, key, budgetMs) {
  let mp3 = null;
  const t0 = Date.now();
  for (const model of G.models) {
    if (mp3 || Date.now() - t0 > budgetMs) break;
    if (Date.now() < (modelPausedUntil[model] || 0)) continue;
    for (let t = 0; t < 2 && !mp3; t++) {
      try { mp3 = (await geminiSpeak(text, lang, gender, style, key, model)).mp3; }
      catch (e) {
        const m = e.message.replace(/\s+/g, ' ');
        console.warn('gemini ' + model + ' failed:', m.slice(0, 300));
        if (/gemini http 429/.test(m)) { modelPausedUntil[model] = Date.now() + (/per ?day|PerDay|daily/i.test(m) ? 30 : 1) * 60000; break; }
        if (/gemini http (403|404)/.test(m)) { modelPausedUntil[model] = Date.now() + 6 * 3600000; break; }   // model not available to this key
        if (!/gemini http (500|503)|no audio|silent audio/.test(m) || t === 1) break;
        await new Promise((r) => setTimeout(r, 1500));
      }
    }
  }
  return mp3;
}
/* where a Gemini clip is saved: one entry per (engine, voice, style, text), so switching voices never mixes clips.
   fusha2: clips saved before 4 Nov 2026 (made at 32 kbps) are silent, so they are never used again */
function geminiPath(text, lang, gender, style) {
  const id = 'gemini|fusha2|' + G.model + '|' + G[lang][gender] + '|' + style;
  return `tts/${lang}/${crypto.createHash('sha1').update(id + '|' + text).digest('hex')}.mp3`;
}
const DAILY_NEW = parseInt(process.env.TTS_DAILY_NEW || '10000', 10);
const IP_HOURLY = parseInt(process.env.TTS_IP_HOURLY || '600', 10);
function visitor(req) {
  // Google's front end ADDS the real address at the end; anything before it can be faked by the caller
  const ip = String(req.headers['x-forwarded-for'] || req.ip || '').split(',').pop().trim();
  return crypto.createHash('sha256').update('mk|' + ip).digest('hex').slice(0, 24);   // no raw IP is stored
}
async function allowNewClip(req, key) {
  if (key && req.headers['x-mk-warm'] && req.headers['x-mk-warm'] === crypto.createHash('sha256').update('warm|' + key).digest('hex')) return true;
  const db = admin.firestore(), now = new Date();
  const day = now.toISOString().slice(0, 10), hour = now.toISOString().slice(0, 13);
  const dayRef = db.collection('tts_limits').doc('day_' + day);
  const ipRef = db.collection('tts_limits').doc('ip_' + visitor(req) + '_' + hour);
  return db.runTransaction(async (t) => {
    const [d, v] = await Promise.all([t.get(dayRef), t.get(ipRef)]);
    const dn = (d.exists && d.get('n')) || 0, vn = (v.exists && v.get('n')) || 0;
    if (dn >= DAILY_NEW || vn >= IP_HOURLY) return false;
    const exp = admin.firestore.Timestamp.fromMillis(now.getTime() + 3 * 864e5);   // for an optional TTL clean-up policy
    t.set(dayRef, { n: dn + 1, exp }, { merge: true });
    t.set(ipRef, { n: vn + 1, exp }, { merge: true });
    return true;
  });
}

exports.narrate = onRequest(
  { cors: true, region: 'us-central1', memory: '512MiB', timeoutSeconds: 60, secrets: [GEMINI_API_KEY] },
  async (req, res) => {
    try {
      const q = Object.assign({}, req.query, req.body || {});
      /* { verses: ['quote', …] } → { refs: ['surah:ayah…' | null, …] }: where each Quran quote is, so the
         site plays Al-Husary's recitation of it. Free (no voice is made) — used for verses added later. */
      if (Array.isArray(q.verses)) {
        const qm = require('./quran-match.js');
        res.set('Cache-Control', 'public, max-age=86400');
        res.json({ refs: q.verses.slice(0, 20).map((v) => { try { return qm.match(String(v).slice(0, 1500)); } catch (e) { return null; } }) });
        return;
      }
      const text = String(q.text || '').trim().slice(0, MAX);
      const lang = String(q.lang || 'ar').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
      const gender = String(q.gender || 'female').toLowerCase() === 'male' ? 'male' : 'female';
      const style = ['story', 'podcast', 'ui'].includes(q.style) ? q.style : 'story';
      if (!text) { res.status(400).json({ error: 'no text' }); return; }

      const bucket = admin.storage().bucket();
      /* TTS_ENGINE=google in functions/.env → use the Google voices even when a Gemini key is set */
      const key = (process.env.TTS_ENGINE || '').toLowerCase() === 'google' ? '' : (GEMINI_API_KEY.value() || '').trim();
      const path = key ? geminiPath(text, lang, gender, style)
        : `tts/${lang}/${crypto.createHash('sha1').update(VOICES[lang][gender].name + '|' + VOICES[lang][gender].pitch + '|' + lang + '|' + gender + '|' + text).digest('hex')}.mp3`;
      const file = bucket.file(path);

      const owner = !!key && req.headers['x-mk-warm'] === crypto.createHash('sha256').update('warm|' + key).digest('hex');
      let [exists] = await file.exists();
      /* { redo: true } from warm-voices.js (owner only) → make this clip again and replace the saved one */
      if (exists && q.redo && owner) exists = false;
      let engine = key ? 'gemini' : 'google';
      /* VISITORS NEVER WAIT FOR GEMINI (default). Gemini clips are made only by the warming run
         (warm-voices.js); a child asking for a line that is not ready yet hears the Google voice at
         once (about 2 s), and that clip is saved too so it is instant next time.
         TTS_LIVE_GEMINI=on in functions/.env → visitors may also create Gemini clips (old behaviour). */
      const liveGemini = (process.env.TTS_LIVE_GEMINI || '').toLowerCase() === 'on';
      if (!exists && key && !owner && !liveGemini) {
        const fbPath = `tts/${lang}/fallback-${crypto.createHash('sha1').update(VOICES[lang][gender].name + '|' + text).digest('hex')}.mp3`;
        const fb = bucket.file(fbPath);
        const [fbExists] = await fb.exists();
        if (!fbExists) {
          let ok = true;
          try { ok = await allowNewClip(req, key); } catch (e) { console.warn('limit check failed (allowing):', e.message); }
          if (!ok) { res.set('Cache-Control', 'no-store'); res.status(429).json({ error: 'limit' }); return; }
          await fb.save(await googleSpeak(text, lang, gender), { metadata: { contentType: 'audio/mpeg', cacheControl: 'public, max-age=31536000, immutable' } });
          await fb.makePublic();
        }
        res.set('Cache-Control', 'no-store');   // not cached by the browser: the Gemini clip is used once warming has made it
        res.json({ url: `https://storage.googleapis.com/${bucket.name}/${fbPath}`, cached: fbExists, engine: 'google' });
        return;
      }
      if (!exists) {
        let ok = true;
        try { ok = await allowNewClip(req, key); } catch (e) { console.warn('limit check failed (allowing):', e.message); }
        if (!ok) { res.set('Cache-Control', 'no-store'); res.status(429).json({ error: 'limit' }); return; }
        let mp3;
        if (key) {
          mp3 = await geminiMake(text, lang, gender, style, key, 15000);   // after 15 s use the backup voice: a child should never wait long
          if (!mp3) { console.warn('gemini unavailable, using google voice'); engine = 'google'; }
        }
        if (!mp3) mp3 = await googleSpeak(text, lang, gender);
        // a Google fallback clip is NOT stored under the Gemini name, so Gemini is retried next time
        const savePath = engine === 'gemini' || !key ? path : `tts/${lang}/fallback-${crypto.createHash('sha1').update(VOICES[lang][gender].name + '|' + text).digest('hex')}.mp3`;
        const out = bucket.file(savePath);
        await out.save(mp3, { metadata: { contentType: 'audio/mpeg', cacheControl: 'public, max-age=31536000, immutable' } });
        await out.makePublic();
        res.set('Cache-Control', engine === 'gemini' || !key ? 'public, max-age=3600' : 'no-store');
        res.json({ url: `https://storage.googleapis.com/${bucket.name}/${savePath}`, cached: false, engine });
        return;
      }
      res.set('Cache-Control', 'public, max-age=3600');
      res.json({ url: `https://storage.googleapis.com/${bucket.name}/${path}`, cached: true, engine });
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: 'tts-failed' });
    }
  }
);

/* ════════════════════════════════════════════════════════════════
   adminReport — secure activity report for the site owner only.
   Callable from the admin dashboard. Verifies the caller's email,
   then uses the Admin SDK to read EVERYTHING (bypassing client rules):
   members, posts+comments, challenges+joins, private progress, and
   abuse reports. Returns one JSON summary the dashboard renders.
   ════════════════════════════════════════════════════════════════ */
const ADMIN_EMAIL = 'bassamomda91@gmail.com';

exports.adminReport = onCall(
  { region: 'us-central1', memory: '512MiB', timeoutSeconds: 120 },
  async (req) => {
    // ── Auth gate: signed in AND the owner's email ──
    const auth = req.auth;
    if (!auth) throw new HttpsError('unauthenticated', 'Sign in required.');
    if ((auth.token.email || '').toLowerCase() !== ADMIN_EMAIL) {
      throw new HttpsError('permission-denied', 'Admins only.');
    }

    const db = admin.firestore();
    const ms = (t) => (t && t.toMillis ? t.toMillis() : (typeof t === 'number' ? t : null));
    const DAY = 86400000, now = Date.now();

    // ── Pull every collection in parallel ──
    const [usersSnap, postsSnap, commentsSnap, challengesSnap, joinsSnap, progressSnap, reportsSnap] =
      await Promise.all([
        db.collection('users').get(),
        db.collection('posts').get(),
        db.collectionGroup('comments').get(),
        db.collection('challenges').get(),
        db.collectionGroup('items').get(),     // joins/{uid}/items/{id}
        db.collection('progress').get(),
        db.collection('reports').get(),
      ]);

    // ── Member directory ──
    const members = {};
    usersSnap.forEach((d) => {
      const u = d.data() || {};
      members[d.id] = {
        uid: d.id,
        name: u.name || u.displayName || 'بدون اسم',
        avatar: u.avatar || u.photoURL || '',
        joinedMs: ms(u.createdAt) || ms(u.joinedAt) || null,
        posts: 0, comments: 0, likesGiven: 0, likesReceived: 0, challengesJoined: 0,
        // seed activity from the family's own "last seen" heartbeat (site opens)
        lastActiveMs: ms(u.lastSeen) || null,
      };
    });
    const touch = (uid, t) => {
      const m = members[uid]; if (!m || !t) return;
      if (!m.lastActiveMs || t > m.lastActiveMs) m.lastActiveMs = t;
    };

    // ── Posts ──
    let totalLikes = 0;
    const postsTimeline = {}; // dayKey -> count
    postsSnap.forEach((d) => {
      const p = d.data() || {};
      const t = ms(p.at) || ms(p.createdAt) || ms(p.ts);
      const likes = Array.isArray(p.likes) ? p.likes.length : (typeof p.likes === 'number' ? p.likes : 0);
      totalLikes += likes;
      if (members[p.uid]) { members[p.uid].posts++; members[p.uid].likesReceived += likes; touch(p.uid, t); }
      if (Array.isArray(p.likes)) p.likes.forEach((luid) => { if (members[luid]) members[luid].likesGiven++; });
      if (t) { const k = new Date(t).toISOString().slice(0, 10); postsTimeline[k] = (postsTimeline[k] || 0) + 1; }
    });

    // ── Comments ──
    commentsSnap.forEach((d) => {
      const c = d.data() || {};
      const t = ms(c.at) || ms(c.createdAt) || ms(c.ts);
      if (members[c.uid]) { members[c.uid].comments++; touch(c.uid, t); }
    });

    // ── Challenge participation ──
    joinsSnap.forEach((d) => {
      const j = d.data() || {};
      const uid = d.ref.parent.parent && d.ref.parent.parent.id;
      if (members[uid]) { members[uid].challengesJoined++; touch(uid, ms(j.at) || ms(j.createdAt) || ms(j.updatedAt)); }
    });

    // ── Challenge creators (making a challenge counts as activity) ──
    challengesSnap.forEach((d) => {
      const ch = d.data() || {};
      const uid = ch.byUid || ch.uid;
      if (members[uid]) touch(uid, ms(ch.createdAt) || ms(ch.at));
    });

    // ── Private learning progress (admin-only visibility) ──
    let progressWithData = 0;
    progressSnap.forEach((d) => {
      const p = d.data() || {};
      const keys = Object.keys(p);
      if (keys.length) progressWithData++;
      const t = ms(p.at) || ms(p.updatedAt) || ms(p.lastSeen);
      if (t) touch(d.id, t);
    });

    // ── Abuse reports / problems ──
    const reports = [];
    reportsSnap.forEach((d) => {
      const r = d.data() || {};
      reports.push({
        id: d.id,
        reason: r.reason || r.type || 'بلاغ',
        note: r.note || r.text || '',
        targetType: r.targetType || (r.postId ? 'post' : ''),
        targetId: r.postId || r.targetId || '',
        byUid: r.uid || '',
        byName: (members[r.uid] && members[r.uid].name) || '',
        createdMs: ms(r.createdAt) || ms(r.ts) || null,
      });
    });
    reports.sort((a, b) => (b.createdMs || 0) - (a.createdMs || 0));

    // ── Derive activity buckets & leaderboard ──
    const memberList = Object.values(members);
    const score = (m) => m.posts * 3 + m.comments * 2 + m.likesGiven + m.challengesJoined;
    const active7 = memberList.filter((m) => m.lastActiveMs && now - m.lastActiveMs <= 7 * DAY).length;
    const active30 = memberList.filter((m) => m.lastActiveMs && now - m.lastActiveMs <= 30 * DAY).length;
    const topContributors = [...memberList].sort((a, b) => score(b) - score(a)).slice(0, 25)
      .map((m) => ({ ...m, score: score(m) }));

    return {
      generatedMs: now,
      totals: {
        members: usersSnap.size,
        posts: postsSnap.size,
        comments: commentsSnap.size,
        likes: totalLikes,
        challenges: challengesSnap.size,
        challengeJoins: joinsSnap.size,
        learnersWithProgress: progressWithData,
        openReports: reports.length,
        active7, active30,
        silent: memberList.filter((m) => !m.lastActiveMs).length,
      },
      topContributors,
      postsTimeline,   // { 'YYYY-MM-DD': count }
      reports,
    };
  }
);

/* ════════════════════════════════════════════════════════════════
   warmVoices — the server prepares the Gemini voice by itself.
   Every 30 minutes it works down warm-list.jsonl (podcasts, then stories,
   most-read first; built by tools/voice-warm/build-list.js) and makes the
   clips that are not saved yet, until Gemini's daily allowance is used up.
   Visitors are never slowed down by it: they get the saved clip, or the
   Google voice at once (see narrate). Progress: Firestore tts_limits/warm_state.
   TTS_WARM=off in functions/.env pauses it.
   ════════════════════════════════════════════════════════════════ */
const { onSchedule } = require('firebase-functions/v2/scheduler');
exports.warmVoices = onSchedule(
  { schedule: 'every 30 minutes', timeZone: 'Europe/London', region: 'us-central1', memory: '512MiB',
    timeoutSeconds: 1500, maxInstances: 1, secrets: [GEMINI_API_KEY] },
  async () => {
    if ((process.env.TTS_WARM || '').toLowerCase() === 'off') return;
    const key = (process.env.TTS_ENGINE || '').toLowerCase() === 'google' ? '' : (GEMINI_API_KEY.value() || '').trim();
    if (!key) return;
    let list;
    try { list = require('fs').readFileSync(require('path').join(__dirname, 'warm-list.jsonl'), 'utf8').split('\n').filter(Boolean); }
    catch (e) { console.log('warm: no warm-list.jsonl'); return; }
    const ref = admin.firestore().collection('tts_limits').doc('warm_state');
    const st = (await ref.get()).data() || {};
    if (st.restUntil && Date.now() < st.restUntil) return;                       // daily allowance used up: wait
    const sig = crypto.createHash('sha1').update(list.length + '|' + list[0] + '|' + list[list.length - 1]).digest('hex');
    let i = st.sig === sig ? (st.i || 0) : 0;                                    // a new list starts from the top
    if (i >= list.length) return;                                                // everything is ready
    const bucket = admin.storage().bucket(), stopAt = Date.now() + 1380000;
    let made = 0, skipped = 0, inRow = 0, restUntil = 0;
    const save = () => ref.set({ sig, i, total: list.length, restUntil, updated: Date.now(),
      madeToday: (st.day === new Date().toISOString().slice(0, 10) ? st.madeToday || 0 : 0) + made,
      day: new Date().toISOString().slice(0, 10) }, { merge: true });
    while (i < list.length && Date.now() < stopAt) {
      let j; try { j = JSON.parse(list[i]); } catch (e) { i++; continue; }
      const [text, lang, gender, style] = j;
      const file = bucket.file(geminiPath(text, lang, gender, style));
      if ((await file.exists())[0]) { i++; continue; }
      const mp3 = await geminiMake(text, lang, gender, style, key, 120000);
      if (!mp3) {
        // every model resting for a while = the daily allowance is used up → come back in an hour
        if (G.models.every((m) => (modelPausedUntil[m] || 0) > Date.now() + 5 * 60000)) { restUntil = Date.now() + 3600000; break; }
        if (++inRow >= 10) break;                                                // something is wrong: try again next run
        i++; skipped++; continue;                                                // this line is voiced on demand instead
      }
      inRow = 0;
      await file.save(mp3, { metadata: { contentType: 'audio/mpeg', cacheControl: 'public, max-age=31536000, immutable' } });
      await file.makePublic();
      made++; i++;
      if (made % 20 === 0) await save();
      await new Promise((r) => setTimeout(r, 1500));
    }
    await save();
    console.log('warm: made', made, 'skipped', skipped, '· at', i, '/', list.length, restUntil ? '· daily limit reached' : '');
  }
);

/* ════════════════════════════════════════════════════════════════
   mosqueTimes — مواقيت مسجد التوفيق في بولتون من صفحته العامة على masjidbox
   كل ٦ ساعات: يقرأ أوقات الأسبوع المنشورة (الأذان والإقامة والجمعة) ويحفظها في
   Firestore: mosques/{slug}.days[YYYY-MM-DD] = { t:[فجر،شروق،ظهر،عصر،مغرب،عشاء], iq:{…}, jum }
   «معسكر القادة» يقرأ هذا المستند ليؤذّن في وقت المسجد. لا يحتاج مفتاحًا.
   لإضافة مسجد آخر من masjidbox: أضف اسمه المختصر (slug) إلى MOSQUES.
   ════════════════════════════════════════════════════════════════ */
const MOSQUES = ['masjid-at-towfiiq'];
function hhmm(iso, tz) {
  if (!iso) return null;
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: tz }).format(new Date(iso));
}
async function syncMosque(slug) {
  const res = await fetch('https://masjidbox.com/prayer-times/' + slug, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; family-timetable)' } });
  if (!res.ok) throw new Error('masjidbox ' + res.status);
  const html = await res.text(), m = /window\.REDUX_STATE = '([^']+)'/.exec(html);
  if (!m) throw new Error('no state');
  const raw = m[1].replace(/%u([0-9A-Fa-f]{4})/g, (x, h) => encodeURIComponent(String.fromCharCode(parseInt(h, 16))));   // الصفحة تخلط %uXXXX مع ترميز URI
  const a = ((JSON.parse(decodeURIComponent(raw)).masjidbox || {}).masjidboxAthany) || {};
  const tz = (a.settings || {}).timezone || 'Europe/London', days = {};
  (a.timetable || []).forEach((r) => {
    const d = String(r.date).slice(0, 10), t = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].map((k) => hhmm(r[k], tz));
    if (t.some((x) => !x)) return;
    const iq = {}; Object.keys(r.iqamah || {}).forEach((k) => { if (typeof r.iqamah[k] === 'string') iq[k] = hhmm(r.iqamah[k], tz); });
    days[d] = { t, iq, jum: (r.jumuah || []).map((x) => hhmm(x, tz)) };
  });
  if (!Object.keys(days).length) throw new Error('empty timetable');
  const ref = admin.firestore().collection('mosques').doc(slug), old = ((await ref.get()).data() || {}).days || {};
  const keep = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10), merged = {};
  Object.keys(old).forEach((k) => { if (k >= keep) merged[k] = old[k]; });
  Object.assign(merged, days);
  await ref.set({ name: a.name || slug, address: a.address || '', source: 'https://masjidbox.com/prayer-times/' + slug, updated: Date.now(), days: merged });
  return Object.keys(days).length;
}
exports.mosqueTimes = onSchedule(
  { schedule: 'every 6 hours', timeZone: 'Europe/London', region: 'us-central1', memory: '256MiB', timeoutSeconds: 60, maxInstances: 1 },
  async () => {
    for (const slug of MOSQUES) {
      try { console.log('mosqueTimes', slug, await syncMosque(slug), 'days'); } catch (e) { console.error('mosqueTimes', slug, e.message); }
    }
  }
);
