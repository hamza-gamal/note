/* Firebase web configuration. These values identify the public web app. */
(function () {
  const firebaseConfig = {
    apiKey: "AIzaSyBlXhmRckcbwsAc9uX432CEnEbDRc3k7HE",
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
  try {
    db.settings({ experimentalAutoDetectLongPolling: true, merge: true });
  } catch (error) {
    console.warn("Firestore transport settings skipped:", error);
  }
  let resolveAuthReady;
  let phoneConfirmation = null;
  let phoneRecaptchaVerifier = null;

  const clearPhoneVerification = () => {
    phoneConfirmation = null;
    if (phoneRecaptchaVerifier) {
      phoneRecaptchaVerifier.clear();
      phoneRecaptchaVerifier = null;
    }
  };

  const authReady = new Promise(resolve => {
    resolveAuthReady = resolve;
  });

  const persistenceReady = auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(error => {
    console.warn("Local Firebase auth persistence unavailable; using session persistence:", error);
    return auth.setPersistence(firebase.auth.Auth.Persistence.SESSION);
  });

  auth.onAuthStateChanged(user => {
    resolveAuthReady(user || null);
    if (user && user.uid) {
      try {
        localStorage.setItem("codev_sso_profile", JSON.stringify({
          uid: user.uid, email: user.email || "", displayName: user.displayName || "", photoURL: user.photoURL || "", updatedAt: Date.now()
        }));
      } catch {}
    }
    window.dispatchEvent(new CustomEvent("codev:firebase-auth", { detail: user || null }));
    renderNoteSsoPrompt(user || null);
  }, error => {
    console.error("Firebase auth state error:", error);
    resolveAuthReady(null);
  });

  function renderNoteSsoPrompt(user) {
    const existing = document.getElementById("codevMetaSsoBar");
    if (user) { existing?.remove(); return; }
    if (existing) return;
    let sso = null;
    try { sso = JSON.parse(localStorage.getItem("codev_sso_profile") || "null"); } catch {}
    if (!sso || !sso.uid || localStorage.getItem("codev_sso_dismissed_note") === sso.uid) return;
    const isAr = (document.documentElement.lang || localStorage.getItem("note_lang")) === "ar";
    const name = sso.displayName || (sso.email ? sso.email.split("@")[0] : "CODEV User");
    const bar = document.createElement("div");
    bar.id = "codevMetaSsoBar";
    bar.style.cssText = "position:fixed;bottom:16px;right:16px;z-index:9500;max-width:340px;background:#13141b;color:#f4f4f5;border:1px solid rgba(255,255,255,0.12);border-radius:16px;padding:12px 14px;box-shadow:0 16px 40px rgba(0,0,0,0.55);display:flex;align-items:center;gap:10px;font-family:inherit;font-size:13px;";
    const esc = s => String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[m]));
    bar.innerHTML = `<div style="width:36px;height:36px;border-radius:50%;background:#e11d48;color:#fff;display:grid;place-items:center;font-weight:700;flex-shrink:0;overflow:hidden;">${sso.photoURL ? `<img src="${esc(sso.photoURL)}" alt="" style="width:100%;height:100%;object-fit:cover;">` : esc(name.charAt(0).toUpperCase())}</div><div style="min-width:0;flex:1;"><div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(isAr ? "المتابعة باسم " + name : "Continue as " + name)}</div><div style="font-size:11.5px;color:#9ca3af;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(sso.email || "")}</div></div><button type="button" data-sso-go style="border:0;background:#e11d48;color:#fff;font-weight:700;font-size:12px;padding:7px 11px;border-radius:9px;cursor:pointer;flex-shrink:0;">${isAr ? "متابعة" : "Continue"}</button><button type="button" data-sso-no aria-label="Dismiss" style="border:0;background:transparent;color:#9ca3af;font-size:15px;padding:4px 6px;cursor:pointer;flex-shrink:0;">×</button>`;
    bar.querySelector("[data-sso-go]")?.addEventListener("click", () => {
      bar.remove();
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account", ...(sso.email ? { login_hint: sso.email } : {}) });
      auth.signInWithPopup(provider).catch(() => {});
    });
    bar.querySelector("[data-sso-no]")?.addEventListener("click", () => {
      try { localStorage.setItem("codev_sso_dismissed_note", sso.uid); } catch {}
      bar.remove();
    });
    document.body?.appendChild(bar);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => { if (!auth.currentUser) renderNoteSsoPrompt(null); });
  } else if (!auth.currentUser) {
    renderNoteSsoPrompt(null);
  }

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

    async sendEmailVerification(user = auth.currentUser) {
      if (!user) throw new Error("Sign in before requesting email verification.");
      await user.sendEmailVerification();
    },

    async linkEmailPassword(email, password) {
      if (!auth.currentUser) throw new Error("Sign in before adding an email password.");
      const credential = firebase.auth.EmailAuthProvider.credential(email, password);
      const result = await auth.currentUser.linkWithCredential(credential);
      return result.user;
    },

    async requestPhoneVerification(phoneNumber, linkToCurrentUser = false) {
      clearPhoneVerification();
      const container = document.getElementById("phoneRecaptchaContainer");
      if (!container) throw new Error("Phone verification container is missing.");
      phoneRecaptchaVerifier = new firebase.auth.RecaptchaVerifier(container, { size: "invisible" });

      try {
        if (linkToCurrentUser) {
          if (!auth.currentUser) throw new Error("Sign in before linking a phone number.");
          phoneConfirmation = await auth.currentUser.linkWithPhoneNumber(phoneNumber, phoneRecaptchaVerifier);
        } else {
          phoneConfirmation = await auth.signInWithPhoneNumber(phoneNumber, phoneRecaptchaVerifier);
        }
      } catch (error) {
        clearPhoneVerification();
        throw error;
      }
    },

    async verifyPhoneCode(code) {
      if (!phoneConfirmation) throw new Error("Request a phone verification code first.");
      const result = await phoneConfirmation.confirm(code);
      phoneConfirmation = null;
      if (phoneRecaptchaVerifier) {
        phoneRecaptchaVerifier.clear();
        phoneRecaptchaVerifier = null;
      }
      return result.user;
    },

    cancelPhoneVerification: clearPhoneVerification,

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
        root.collection("notes").get({ source: "server" }),
        root.collection("settings").doc("app").get({ source: "server" })
      ]);

      return {
        records: notesSnapshot.docs.map(doc => doc.data()).filter(r => !r?.isMediaChunk),
        settings: settingsSnapshot.exists ? settingsSnapshot.data() : {}
      };
    },

    async saveMediaChunks(uid, attId, dataUrl) {
      if (!uid || !attId || !dataUrl) return 0;
      const chunkSize = 400000;
      const total = Math.ceil(dataUrl.length / chunkSize);
      const notesRef = userRef(uid).collection("notes");
      for (let offset = 0; offset < total; offset += 5) {
        const end = Math.min(total, offset + 5);
        await Promise.all(
          Array.from({ length: end - offset }, (_, k) => {
            const i = offset + k;
            const slice = dataUrl.slice(i * chunkSize, (i + 1) * chunkSize);
            const docId = "__media_" + encodeURIComponent(String(attId)) + "_" + i;
            return notesRef.doc(docId).set({
              id: docId,
              isMediaChunk: true,
              attId: String(attId),
              idx: i,
              total,
              data: slice
            });
          })
        );
      }
      return total;
    },

    async loadMediaChunks(uid, attId, total) {
      if (!uid || !attId || !total) return null;
      const notesRef = userRef(uid).collection("notes");
      const parts = await Promise.all(
        Array.from({ length: total }, async (_, i) => {
          const docId = "__media_" + encodeURIComponent(String(attId)) + "_" + i;
          try {
            const snap = await notesRef.doc(docId).get({ source: "server" });
            return snap.exists ? snap.data().data || "" : "";
          } catch {
            const snap = await notesRef.doc(docId).get();
            return snap.exists ? snap.data().data || "" : "";
          }
        })
      );
      if (parts.some(p => !p)) return null;
      return parts.join("");
    },

    async saveRecords(uid, records) {
      if (!Array.isArray(records) || !records.length) return;
      const notesRef = userRef(uid).collection("notes");
      for (let offset = 0; offset < records.length; offset += 25) {
        const chunk = records.slice(offset, offset + 25);
        try {
          const batch = db.batch();
          chunk.forEach(record => {
            const docId = encodeURIComponent(String(record.id));
            batch.set(notesRef.doc(docId), record);
          });
          await batch.commit();
        } catch (batchErr) {
          for (const record of chunk) {
            try {
              const docId = encodeURIComponent(String(record.id));
              await notesRef.doc(docId).set(record);
            } catch (singleErr) {
              console.warn("Skipped failed note sync record:", record.id, singleErr);
            }
          }
        }
      }
    },

    async saveSettings(uid, settings) {
      if (!settings) return;
      await userRef(uid).collection("settings").doc("app").set({
        ...settings,
        serverTime: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
    },

    async saveAccount(uid, records, settings) {
      await this.saveRecords(uid, records);
      await this.saveSettings(uid, settings);
    },

    watchAccount(uid, handlers, onError) {
      const root = userRef(uid);
      const isFn = typeof handlers === "function";
      const onNotes = isFn ? () => handlers() : handlers?.onNotes;
      const onSettings = isFn ? () => handlers() : handlers?.onSettings;

      const unsubscribeNotes = root.collection("notes").onSnapshot(
        snapshot => {
          if (!onNotes) return;
          const records = snapshot.docs.map(doc => doc.data()).filter(r => !r?.isMediaChunk);
          onNotes(records, {
            fromCache: snapshot.metadata.fromCache,
            hasPendingWrites: snapshot.metadata.hasPendingWrites
          });
        },
        error => onError?.(error)
      );

      const unsubscribeSettings = root.collection("settings").doc("app").onSnapshot(
        snapshot => {
          if (!onSettings) return;
          const settings = snapshot.exists ? snapshot.data() : {};
          const serverTimeMs = settings?.serverTime && typeof settings.serverTime.toMillis === "function"
            ? settings.serverTime.toMillis()
            : 0;
          onSettings(settings, {
            fromCache: snapshot.metadata.fromCache,
            hasPendingWrites: snapshot.metadata.hasPendingWrites,
            serverTimeMs
          });
        },
        error => onError?.(error)
      );

      return () => {
        unsubscribeNotes();
        unsubscribeSettings();
      };
    }
  };
})();
