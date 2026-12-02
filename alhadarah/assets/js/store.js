/* Alhadarah Academy — data layer. One small API, two back ends:
     DEMO  (config.firebase = null): everything lives in this browser's localStorage, seeded with sample data.
     LIVE  (config.firebase = {...}): Firebase Authentication + Cloud Firestore, protected by firestore.rules.
   API (all async):  list(coll, where?)  get(coll,id)  set(coll,id,data)  add(coll,data)  remove(coll,id)
                     onAuth(cb)  signIn(email,pw)  signUp(name,email,pw)  resetPassword(email)  signOut()  demoSignIn(uid)
   `where` is a list of [field, '==' | 'in', value] — the same filters the security rules check. */
window.ALHStore = (function () {
  const C = window.ALH || {}, LIVE = !!C.firebase, KEY = 'alh.demo.v1', WHO = 'alh.demo.user';
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const match = (doc, where) => (where || []).every(([f, op, v]) => op === 'in' ? v.includes(doc[f]) : doc[f] === v);
  let authCb = () => {};

  /* ---------------- DEMO back end ---------------- */
  let db = null;
  const mem = {};                                        // fallback when localStorage is blocked (private windows)
  const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return mem[k] || null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { mem[k] = v; } }, del: k => { try { localStorage.removeItem(k); } catch (e) { delete mem[k]; } } };
  function load() {
    if (!db) { try { db = JSON.parse(ls.get(KEY)); } catch (e) {} db = db || {}; }
    if (!db._seeded && window.ALH_DEMO) {                // first visit to the portal: add the sample school
      const seed = window.ALH_DEMO();
      for (const c in seed) db[c] = Object.assign({}, seed[c], db[c]);
      db._seeded = true; save();
    }
    return db;
  }
  const save = () => ls.set(KEY, JSON.stringify(db));
  window.addEventListener('storage', e => { if (e.key === KEY) db = null; });   // another tab changed the demo data: re-read it
  const demo = {
    async ready() { load(); },
    onAuth(cb) { authCb = cb; const u = ls.get(WHO); cb(u && load().users && db.users[u] ? Object.assign({ uid: u }, db.users[u]) : null); },
    async demoSignIn(uid) { ls.set(WHO, uid); authCb(Object.assign({ uid }, load().users[uid])); },
    async signOut() { ls.del(WHO); authCb(null); },
    async list(coll, where) { const c = load()[coll] || {}; return Object.keys(c).map(id => Object.assign({ id }, c[id])).filter(d => match(d, where)); },
    async get(coll, id) { const d = (load()[coll] || {})[id]; return d ? Object.assign({ id }, d) : null; },
    async set(coll, id, data) { load(); db[coll] = db[coll] || {}; db[coll][id] = Object.assign({}, db[coll][id], data); delete db[coll][id].id; save(); return id; },
    async add(coll, data) { return this.set(coll, newId(), data); },
    async remove(coll, id) { load(); if (db[coll]) delete db[coll][id]; save(); },
    // live updates for one document (online games). Demo: other tabs of this browser.
    watch(coll, id, cb) { let last = null; const tick = () => { db = null; const d = (load()[coll] || {})[id], j = JSON.stringify(d || null); if (j !== last) { last = j; cb(d ? Object.assign({ id }, d) : null); } };
      tick(); const t = setInterval(tick, 700); return () => clearInterval(t); },
    // files: in the demo, small files are kept in this browser so uploading can be tried out
    async upload(path, file) { if (file.size > 1.5 * 1024 * 1024) throw new Error('demo-size');
      const url = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(file); });
      load(); db._files = db._files || {}; db._files[path] = url; try { save(); } catch (e) { delete db._files[path]; throw new Error('demo-size'); } return path; },
    async fileUrl(path) { return (load()._files || {})[path] || ''; },
    resetDemo() { ls.del(KEY); ls.del(WHO); db = null; }
  };

  /* ---------------- LIVE back end (Firebase) ---------------- */
  const V = '10.12.5', SDK = ['app', 'auth', 'firestore'].map(n => `https://www.gstatic.com/firebasejs/${V}/firebase-${n}-compat.js`);
  let fs = null, auth = null, st = null, readyP = null;
  const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('Could not load ' + src)); document.head.appendChild(s); });
  const out = d => Object.assign({ id: d.id }, d.data());
  const live = {
    ready() {
      return readyP || (readyP = (async () => {
        for (const s of SDK) await script(s);
        const app = firebase.initializeApp(C.firebase); auth = firebase.auth(); fs = firebase.firestore();
        if (C.firebaseEmulator) { auth.useEmulator('http://' + C.firebaseEmulator.auth, { disableWarnings: true }); fs.useEmulator(...C.firebaseEmulator.firestore); }
        if (C.firebase.storageBucket) { await script(`https://www.gstatic.com/firebasejs/${V}/firebase-storage-compat.js`); st = firebase.storage(); if (C.firebaseEmulator && C.firebaseEmulator.storage) st.useEmulator(...C.firebaseEmulator.storage); }
        return app;
      })());
    },
    onAuth(cb) {
      authCb = cb;
      this.ready().then(() => auth.onAuthStateChanged(async u => {
        if (!u) return cb(null);
        let p = null; try { p = await this.get('users', u.uid); } catch (e) {}
        cb(Object.assign({ uid: u.uid, email: u.email, role: 'pending', name: u.displayName || u.email }, p || {}, { uid: u.uid }));
      }), e => cb(null, e));
    },
    async signIn(email, pw) { await this.ready(); await auth.signInWithEmailAndPassword(email, pw); },
    async signUp(name, email, pw) {
      await this.ready(); const r = await auth.createUserWithEmailAndPassword(email, pw);
      await r.user.updateProfile({ displayName: name });
      await fs.collection('users').doc(r.user.uid).set({ name, email, role: 'pending', childIds: [], classIds: [], createdAt: new Date().toISOString() });
      authCb({ uid: r.user.uid, email, name, role: 'pending', childIds: [], classIds: [] });
    },
    async resetPassword(email) { await this.ready(); await auth.sendPasswordResetEmail(email); },
    async signOut() { await auth.signOut(); },
    async list(coll, where) {
      await this.ready();
      const base = fs.collection(coll), eq = (where || []).filter(w => w[1] === '=='), inn = (where || []).find(w => w[1] === 'in');
      const run = async extra => { let q = base; for (const w of eq.concat(extra ? [extra] : [])) q = q.where(w[0], '==', w[2]); return (await q.get()).docs.map(out); };
      if (!inn) return run();
      const parts = await Promise.all(inn[2].map(v => run([inn[0], '==', v])));   // one query per value: simple for the security rules to prove
      return [].concat(...parts);
    },
    async get(coll, id) { await this.ready(); const d = await fs.collection(coll).doc(id).get(); return d.exists ? out(d) : null; },
    async set(coll, id, data) { await this.ready(); const d = Object.assign({}, data); delete d.id; await fs.collection(coll).doc(id).set(d, { merge: true }); return id; },
    async add(coll, data) { await this.ready(); const d = Object.assign({}, data); delete d.id; return (await fs.collection(coll).add(d)).id; },
    async remove(coll, id) { await this.ready(); await fs.collection(coll).doc(id).delete(); },
    // book files (Reading Clubs) — needs storageBucket in the Firebase config and storage.rules deployed
    async upload(path, file) { await this.ready(); if (!st) throw new Error('No storageBucket configured'); await st.ref(path).put(file, { contentType: file.type || (/\.epub$/i.test(file.name) ? 'application/epub+zip' : 'application/pdf') }); return path; },
    async fileUrl(path) { await this.ready(); return st ? st.ref(path).getDownloadURL() : ''; },
    watch(coll, id, cb) { let un = () => {}, stop = false; this.ready().then(() => { if (!stop) un = fs.collection(coll).doc(id).onSnapshot(d => cb(d.exists ? out(d) : null), () => cb(null)); }); return () => { stop = true; un(); }; }
  };

  return Object.assign(LIVE ? live : demo, { mode: LIVE ? 'live' : 'demo', newId });
})();
