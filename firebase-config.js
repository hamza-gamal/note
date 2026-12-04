/* Firebase web configuration. These values identify the public web app. */
(function () {
  const firebaseConfig = {
    apiKey: "AIzaSyBIXhmRckcbwsAc9uX432CEnEbDRc3K7HE",
    authDomain: "table-hub-514616.firebaseapp.com",
    projectId: "table-hub-514616",
    storageBucket: "table-hub-514616.firebasestorage.app",
    messagingSenderId: "592566520210",
    appId: "1:592566520210:web:57bf5c0c38aa05c9b5194b"
  };

  if (typeof firebase === "undefined") {
    console.error("Firebase SDK failed to load.");
    return;
  }

  const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(firebaseConfig);
  const auth = app.auth();
  const db = app.firestore();
  let resolveAuthReady;

  const authReady = new Promise(resolve => {
    resolveAuthReady = resolve;
  });

  const persistenceReady = auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(error => {
    console.warn("Local Firebase auth persistence unavailable; using session persistence:", error);
    return auth.setPersistence(firebase.auth.Auth.Persistence.SESSION);
  });

  auth.onAuthStateChanged(user => {
    resolveAuthReady(user || null);
    window.dispatchEvent(new CustomEvent("codev:firebase-auth", { detail: user || null }));
  }, error => {
    console.error("Firebase auth state error:", error);
    resolveAuthReady(null);
  });

  const userRef = uid => db.collection("users").doc(uid);

  window.CodevFirebase = {
    auth,
    db,
    authReady,
    persistenceReady,

    async signInWithGooglePopup() {
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      // Open the popup before awaiting anything so the browser still recognizes
      // this call as a direct response to the user's click.
      const result = await auth.signInWithPopup(provider);
      return result.user;
    },

    async signInWithGoogleRedirect() {
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      await auth.signInWithRedirect(provider);
    },

    async getRedirectResult() {
      return auth.getRedirectResult();
    },

    async signInWithEmail(email, password) {
      const result = await auth.signInWithEmailAndPassword(email, password);
      return result.user;
    },

    async createEmailAccount(email, password, displayName) {
      const result = await auth.createUserWithEmailAndPassword(email, password);
      if (displayName) {
        await result.user.updateProfile({ displayName });
      }
      return result.user;
    },

    async signOut() {
      await auth.signOut();
    },

    async loadAccount(uid) {
      const root = userRef(uid);
      const [notesSnapshot, settingsSnapshot] = await Promise.all([
        root.collection("notes").get(),
        root.collection("settings").doc("app").get()
      ]);

      return {
        records: notesSnapshot.docs.map(doc => doc.data()),
        settings: settingsSnapshot.exists ? settingsSnapshot.data() : {}
      };
    },

    async saveAccount(uid, records, settings) {
      const notesRef = userRef(uid).collection("notes");
      for (let offset = 0; offset < records.length; offset += 400) {
        const batch = db.batch();
        records.slice(offset, offset + 400).forEach(record => {
          const docId = encodeURIComponent(String(record.id));
          batch.set(notesRef.doc(docId), record);
        });
        await batch.commit();
      }
      await userRef(uid).collection("settings").doc("app").set(settings, { merge: true });
    }
  };
})();
