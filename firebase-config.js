(() => {
  "use strict";

  const api = () => window.CodevApi;
  let lastPhoneNumber = "";
  const authChangeCbs = new Set();

  function emitFirebaseAuth(user) {
    authChangeCbs.forEach(fn => {
      try { fn(user || null); } catch {}
    });
    window.dispatchEvent(new CustomEvent("codev:firebase-auth", { detail: user || null }));
  }

  if (api()) {
    api().onAuthChange(user => emitFirebaseAuth(user));
  }

  window.CodevFirebase = {
    isConfigured: true,
    authReady: api() ? api().ready : Promise.resolve(null),
    persistenceReady: Promise.resolve(true),
    getSavedAccounts: () => api()?.getSavedAccounts?.() || [],
    auth: {
      get currentUser() {
        return api()?.getUser?.() || null;
      },
      onAuthStateChanged(cb) {
        authChangeCbs.add(cb);
        try { cb(api()?.getUser?.() || null); } catch {}
        return () => authChangeCbs.delete(cb);
      }
    },

    async signInWithGooglePopup(loginHint = "") {
      return await api().signInGooglePopup(loginHint);
    },

    async signInWithGoogleRedirect(loginHint = "") {
      return await api().signInGooglePopup(loginHint);
    },

    async getRedirectResult() {
      return null;
    },

    async signInWithEmail(email, password) {
      return await api().loginEmail(email, password);
    },

    async sendEmailVerification() {
      return true;
    },

    async linkEmailPassword(email, password) {
      return await api().linkEmailPassword(email, password);
    },

    async requestPhoneVerification(phoneNumber, linkToCurrentUser = false) {
      lastPhoneNumber = String(phoneNumber || "").trim();
      return await api().requestPhoneOtp(lastPhoneNumber, Boolean(linkToCurrentUser));
    },

    async verifyPhoneCode(code, phoneNumber) {
      const u = await api().verifyPhoneOtp(phoneNumber || lastPhoneNumber, code);
      lastPhoneNumber = "";
      return u;
    },

    cancelPhoneVerification() {
      lastPhoneNumber = "";
    },

    async createEmailAccount(email, password, displayName) {
      return await api().registerEmail(email, password, displayName);
    },

    async switchAccount(uid) {
      return await api().switchAccount(uid);
    },

    async signOut() {
      await api().signOut();
    },

    async loadAccount() {
      return await api().request("/api/notes/account");
    },

    async saveMediaChunks(uid, attId, dataUrl) {
      if (!uid || !attId || !dataUrl) return 0;
      await api().request("/api/media/upload", {
        method: "POST",
        body: JSON.stringify({
          scope: "notes",
          clientId: String(attId),
          name: String(attId),
          dataUrl
        })
      });
      return 1;
    },

    async loadMediaChunks(uid, attId) {
      if (!uid || !attId) return null;
      const cleanId = String(attId).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 64);
      const mediaId = `notes_${uid}_${cleanId}`;
      try {
        const res = await api().request(`/api/media/${encodeURIComponent(mediaId)}/data`);
        return res.dataUrl || null;
      } catch {
        return null;
      }
    },

    async saveRecords(uid, records) {
      if (!Array.isArray(records) || !records.length) return;
      await api().request("/api/notes/sync", {
        method: "POST",
        body: JSON.stringify({ records, deviceId: api().DEVICE_ID })
      });
    },

    async saveSettings(uid, settings) {
      if (!settings) return;
      await api().request("/api/notes/sync", {
        method: "POST",
        body: JSON.stringify({ settings, deviceId: api().DEVICE_ID })
      });
    },

    async saveAccount(uid, records, settings) {
      await api().request("/api/notes/sync", {
        method: "POST",
        body: JSON.stringify({
          records: Array.isArray(records) ? records : [],
          settings: settings || null,
          deviceId: api().DEVICE_ID
        })
      });
    },

    watchAccount(uid, handlers, onError) {
      const isFn = typeof handlers === "function";
      const onNotes = isFn ? () => handlers() : handlers?.onNotes;
      const onSettings = isFn ? () => handlers() : handlers?.onSettings;
      let stopped = false;

      const pull = async () => {
        if (stopped || api()?.getUser?.()?.uid !== uid) return;
        try {
          const data = await api().request("/api/notes/account");
          if (stopped) return;
          if (onNotes) onNotes(data.records || [], { fromCache: false, hasPendingWrites: false });
          if (onSettings) {
            const s = data.settings || {};
            onSettings(s, { fromCache: false, hasPendingWrites: false, serverTimeMs: Number(s.serverTimeMs || Date.now()) });
          }
        } catch (err) {
          onError?.(err);
        }
      };

      pull();
      const unsubNotes = api().onEvent("notes_updated", ev => {
        if (ev?.fromDevice && ev.fromDevice === api().DEVICE_ID) return;
        pull();
      });

      return () => {
        stopped = true;
        unsubNotes();
      };
    }
  };
})();
