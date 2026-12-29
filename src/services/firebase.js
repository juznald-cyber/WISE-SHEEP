// WISE SHEEP - Firebase Realtime Synchronization & Room Management
// Proyecto Firebase: wise-sheep

export const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyDETtxtniKFllnQy602q_PsrezWt0cpcps",
  authDomain: "wise-sheep.firebaseapp.com",
  projectId: "wise-sheep",
  storageBucket: "wise-sheep.firebasestorage.app",
  messagingSenderId: "1020836902632",
  appId: "1:1020836902632:web:96f335a9d998685958bb5d",
  measurementId: "G-S893RM5RS6"
};

export class RoomManager {
  constructor() {
    this.channel = null;
    this.currentPin = null;
    this.listeners = [];
    this.isHost = false;
    this.playerId = localStorage.getItem('ws_player_id') || ('player_' + Math.random().toString(36).substring(2, 9));
    localStorage.setItem('ws_player_id', this.playerId);

    this.unsubRoom = null;
    this.unsubPlayers = null;
    this.unsubAnswers = null;
    this.unsubVotes = null;

    // Calibración de reloj contra servidor Firestore (sincronización simultánea entre celulares)
    this.serverClockOffsetMs = 0;
    this.clockSynced = false;
    this.clockRttMs = null;
    this._clockSyncPromise = null;

    // BroadcastChannel local para pruebas en la misma máquina
    if (typeof BroadcastChannel !== 'undefined') {
      this.channel = new BroadcastChannel('wise_sheep_rooms');
      this.channel.onmessage = (event) => this.handleLocalMessage(event.data);
    }

    // Inicializar Firebase automáticamente
    this.initFirebase(DEFAULT_FIREBASE_CONFIG);
  }

  generatePin() {
    return Math.floor(1000 + Math.random() * 9000).toString();
  }

  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  }

  notify(data) {
    this.listeners.forEach(cb => cb(data));
  }

  handleLocalMessage(msg) {
    if (!msg || msg.pin !== this.currentPin) return;
    this.notify(msg);
  }

  async initFirebase(config) {
    if (!config || !config.apiKey) return false;
    try {
      if (window.firebaseApp && window.firebaseFirestore) return true;
      const { initializeApp } = await import('https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js');
      const { 
        getFirestore, 
        doc, 
        collection, 
        setDoc, 
        updateDoc, 
        onSnapshot, 
        getDoc,
        getDocFromServer,
        getDocs,
        deleteDoc,
        serverTimestamp
      } = await import('https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js');

      window.firebaseApp = initializeApp(config);
      window.firebaseFirestore = getFirestore(window.firebaseApp);
      window.firebaseFirestoreModule = { 
        doc, 
        collection, 
        setDoc, 
        updateDoc, 
        onSnapshot, 
        getDoc,
        getDocFromServer,
        getDocs,
        deleteDoc,
        serverTimestamp
      };
      console.log('🔥 Firebase conectado exitosamente a Firestore (wise-sheep)');
      return true;
    } catch (err) {
      console.warn('Firebase no pudo inicializar aún:', err.message);
      return false;
    }
  }

  // ==============================================================
  // SINCRONIZACIÓN DE RELOJ CONTRA SERVIDOR (PREVENIR DESFASE)
  // ==============================================================

  getServerNowMs() {
    return Date.now() + (this.serverClockOffsetMs || 0);
  }

  async syncServerClockOffset(pin, clientId = null, { force = false } = {}) {
    if (!pin) return this.serverClockOffsetMs;
    if (!force && this.clockSynced) return this.serverClockOffsetMs;
    if (this._clockSyncPromise) return this._clockSyncPromise;

    this._clockSyncPromise = (async () => {
      if (!window.firebaseFirestore || !window.firebaseFirestoreModule) {
        return this.serverClockOffsetMs;
      }
      const db = window.firebaseFirestore;
      const { doc, setDoc, getDoc, getDocFromServer, serverTimestamp } = window.firebaseFirestoreModule;
      if (!serverTimestamp) return this.serverClockOffsetMs;

      const syncId = clientId || this.playerId || 'host';
      const ref = doc(db, 'rooms', pin, 'clockSync', syncId);
      let bestOffset = this.serverClockOffsetMs;
      let bestRtt = Infinity;

      // 2 muestras rápidas: elegimos la de menor RTT para máxima precisión
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const t0 = Date.now();
          await setDoc(ref, { pingAt: serverTimestamp(), attempt, clientSentAt: t0 });
          const t1 = Date.now();
          const rtt = Math.max(0, t1 - t0);
          const snap = getDocFromServer ? await getDocFromServer(ref) : await getDoc(ref);
          const serverTs = snap?.data?.()?.pingAt;
          if (serverTs && typeof serverTs.toMillis === 'function') {
            const serverMs = serverTs.toMillis();
            const midMs = (t0 + t1) / 2;
            const offset = Math.round(serverMs - midMs);
            if (rtt < bestRtt) {
              bestRtt = rtt;
              bestOffset = offset;
            }
          }
        } catch (err) {
          console.warn('No se pudo calibrar reloj contra Firestore:', err?.message || err);
        }
      }

      if (Number.isFinite(bestRtt)) {
        this.serverClockOffsetMs = bestOffset;
        this.clockRttMs = bestRtt;
        this.clockSynced = true;
        console.log(`⏱️ Reloj calibrado con Firestore: offset=${bestOffset}ms, RTT=${bestRtt}ms`);
      }
      return this.serverClockOffsetMs;
    })().finally(() => {
      this._clockSyncPromise = null;
    });

    return this._clockSyncPromise;
  }

  // ==============================================================
  // MÉTODOS DEL ANFITRIÓN (HOST)
  // ==============================================================

  async createOrUpdateRoom(pin, roomData) {
    this.currentPin = pin;
    const data = {
      ...roomData,
      pin,
      updatedAt: Date.now()
    };

    localStorage.setItem(`ws_room_${pin}`, JSON.stringify(data));
    if (this.channel) {
      this.channel.postMessage({ pin, action: 'ROOM_UPDATE', payload: data });
    }

    if (window.firebaseFirestore && window.firebaseFirestoreModule) {
      try {
        const db = window.firebaseFirestore;
        const { doc, setDoc } = window.firebaseFirestoreModule;
        await setDoc(doc(db, 'rooms', pin), data, { merge: true });
      } catch (err) {
        console.error('Error guardando sala en Firestore:', err);
      }
    }
  }

  /**
   * Reemplaza limpiamente campos de primer nivel (como mezclaBoard) sin deep-merge de subcampos obsoletos.
   * Evita que queden spawnId/colores/mensajes viejos pegados en teléfonos al volver a IDLE.
   */
  async updateRoomFields(pin, roomData) {
    this.currentPin = pin;
    const data = {
      ...roomData,
      pin,
      updatedAt: Date.now()
    };

    let mergedLocal = data;
    try {
      const prevRaw = localStorage.getItem(`ws_room_${pin}`);
      if (prevRaw) {
        mergedLocal = { ...JSON.parse(prevRaw), ...data };
      }
      localStorage.setItem(`ws_room_${pin}`, JSON.stringify(mergedLocal));
    } catch (e) {}

    if (this.channel) {
      this.channel.postMessage({ pin, action: 'ROOM_UPDATE', payload: mergedLocal });
    }

    if (window.firebaseFirestore && window.firebaseFirestoreModule) {
      const db = window.firebaseFirestore;
      const { doc, updateDoc, setDoc } = window.firebaseFirestoreModule;
      const ref = doc(db, 'rooms', pin);
      try {
        await updateDoc(ref, data);
      } catch (err) {
        // Si el documento aún no existe, crearlo reemplazando explícitamente solo estos campos
        try {
          await setDoc(ref, data, { mergeFields: Object.keys(data) });
        } catch (fallbackErr) {
          console.error('Error actualizando campos de sala en Firestore:', fallbackErr);
        }
      }
    }
  }

  listenToPlayers(pin, onPlayersUpdate) {
    this.currentPin = pin;
    if (this.unsubPlayers) this.unsubPlayers();

    if (window.firebaseFirestore && window.firebaseFirestoreModule) {
      const db = window.firebaseFirestore;
      const { collection, onSnapshot } = window.firebaseFirestoreModule;
      this.unsubPlayers = onSnapshot(collection(db, 'rooms', pin, 'players'), (snapshot) => {
        const players = {};
        snapshot.forEach(docSnap => {
          players[docSnap.id] = docSnap.data();
        });
        onPlayersUpdate(players);
      }, (err) => {
        console.warn('Error escuchando jugadores:', err);
      });
    }
  }

  listenToAnswers(pin, onAnswerReceived) {
    this.currentPin = pin;
    if (this.unsubAnswers) this.unsubAnswers();

    if (window.firebaseFirestore && window.firebaseFirestoreModule) {
      const db = window.firebaseFirestore;
      const { collection, onSnapshot } = window.firebaseFirestoreModule;
      this.unsubAnswers = onSnapshot(collection(db, 'rooms', pin, 'answers'), (snapshot) => {
        snapshot.docChanges().forEach((change) => {
          if (change.type === 'added' || change.type === 'modified') {
            const answerData = change.doc.data();
            onAnswerReceived(change.doc.id, answerData);
          }
        });
      }, (err) => {
        console.warn('Error escuchando respuestas:', err);
      });
    }
  }

  // El anfitrión escucha las votaciones en vivo
  listenToVotes(pin, onVoteReceived) {
    this.currentPin = pin;
    if (this.unsubVotes) this.unsubVotes();

    if (window.firebaseFirestore && window.firebaseFirestoreModule) {
      const db = window.firebaseFirestore;
      const { collection, onSnapshot } = window.firebaseFirestoreModule;
      this.unsubVotes = onSnapshot(collection(db, 'rooms', pin, 'votes'), (snapshot) => {
        snapshot.docChanges().forEach((change) => {
          if (change.type === 'added' || change.type === 'modified') {
            const voteData = change.doc.data();
            onVoteReceived(change.doc.id, voteData);
          }
        });
      }, (err) => {
        console.warn('Error escuchando votos:', err);
      });
    }
  }

  // ==============================================================
  // MÉTODOS DEL JUGADOR (PLAYER)
  // ==============================================================

  listenToRoomState(pin, onStateChange) {
    this.currentPin = pin;
    if (this.unsubRoom) this.unsubRoom();

    if (window.firebaseFirestore && window.firebaseFirestoreModule) {
      const db = window.firebaseFirestore;
      const { doc, onSnapshot } = window.firebaseFirestoreModule;
      this.unsubRoom = onSnapshot(doc(db, 'rooms', pin), (docSnap) => {
        if (docSnap.exists()) {
          const roomData = docSnap.data();
          onStateChange(roomData);
        }
      }, (err) => {
        console.warn('Error escuchando estado de sala:', err);
      });
    }
  }

  async registerPlayer(pin, playerId, playerData) {
    this.currentPin = pin;
    const data = {
      ...playerData,
      playerId,
      updatedAt: Date.now()
    };

    if (this.channel) {
      this.channel.postMessage({ pin, action: 'PLAYER_JOINED', payload: data });
    }

    if (window.firebaseFirestore && window.firebaseFirestoreModule) {
      try {
        const db = window.firebaseFirestore;
        const { doc, setDoc } = window.firebaseFirestoreModule;
        await setDoc(doc(db, 'rooms', pin, 'players', playerId), data, { merge: true });
        console.log(`Jugador ${playerData.name} registrado en Firestore rooms/${pin}/players/${playerId}`);
      } catch (err) {
        console.error('Error registrando jugador en Firestore:', err);
      }
    }
  }

  async submitAnswer(pin, playerId, answerData) {
    this.currentPin = pin;
    const data = {
      ...answerData,
      playerId,
      timestamp: Date.now()
    };

    if (this.channel) {
      this.channel.postMessage({ pin, action: 'SUBMIT_ANSWER', payload: data });
    }

    if (window.firebaseFirestore && window.firebaseFirestoreModule) {
      try {
        const db = window.firebaseFirestore;
        const { doc, setDoc, serverTimestamp } = window.firebaseFirestoreModule;
        const payload = serverTimestamp
          ? { ...data, serverTime: serverTimestamp() }
          : data;
        await setDoc(doc(db, 'rooms', pin, 'answers', playerId), payload);
        console.log(`Respuesta enviada a Firestore para jugador ${playerId}:`, data);
        return true;
      } catch (err) {
        console.error('Error enviando respuesta a Firestore:', err);
        return false;
      }
    }
    return true;
  }

  // Enviar voto de la dinámica / encuesta
  async submitVote(pin, playerId, voteData) {
    this.currentPin = pin;
    const data = {
      ...voteData,
      playerId,
      timestamp: Date.now()
    };

    if (this.channel) {
      this.channel.postMessage({ pin, action: 'SUBMIT_VOTE', payload: data });
    }

    if (window.firebaseFirestore && window.firebaseFirestoreModule) {
      try {
        const db = window.firebaseFirestore;
        const { doc, setDoc } = window.firebaseFirestoreModule;
        await setDoc(doc(db, 'rooms', pin, 'votes', playerId), data);
        console.log(`Voto registrado en Firestore para jugador ${playerId}:`, data);
        return true;
      } catch (err) {
        console.error('Error enviando voto a Firestore:', err);
        return false;
      }
    }
    return true;
  }

  // Expulsar a un jugador de la sala (Anfitrión)
  async removePlayer(pin, playerId) {
    if (!pin || !playerId) return false;
    const kickedAt = Date.now();

    if (this.channel) {
      this.channel.postMessage({
        pin,
        action: 'PLAYER_KICKED',
        payload: { playerId, kickedAt }
      });
    }

    if (window.firebaseFirestore && window.firebaseFirestoreModule) {
      try {
        const db = window.firebaseFirestore;
        const { doc, deleteDoc, setDoc } = window.firebaseFirestoreModule;

        // 1. Marcar al jugador como expulsado en el documento de la sala para notificar a su teléfono
        await setDoc(doc(db, 'rooms', pin), {
          kickedPlayers: {
            [playerId]: kickedAt
          },
          updatedAt: kickedAt
        }, { merge: true });

        // 2. Eliminar al jugador de la subcolección players y limpiar su respuesta/voto actual
        await Promise.allSettled([
          deleteDoc(doc(db, 'rooms', pin, 'players', playerId)),
          deleteDoc(doc(db, 'rooms', pin, 'answers', playerId)),
          deleteDoc(doc(db, 'rooms', pin, 'votes', playerId))
        ]);

        console.log(`🚫 Jugador ${playerId} expulsado de la sala ${pin}`);
        return true;
      } catch (err) {
        console.error('Error expulsando jugador de Firestore:', err);
        return false;
      }
    }
    return true;
  }

  // Desuscribirse de todos los listeners activos de la sala
  leaveRoom() {
    if (this.unsubRoom) {
      this.unsubRoom();
      this.unsubRoom = null;
    }
    if (this.unsubPlayers) {
      this.unsubPlayers();
      this.unsubPlayers = null;
    }
    if (this.unsubAnswers) {
      this.unsubAnswers();
      this.unsubAnswers = null;
    }
    if (this.unsubVotes) {
      this.unsubVotes();
      this.unsubVotes = null;
    }
    this.currentPin = null;
  }
}

export const roomSync = new RoomManager();
