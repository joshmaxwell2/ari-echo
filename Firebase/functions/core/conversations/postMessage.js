// functions/api/conversations/postMessage.js
const functions = require("firebase-functions/v2");
const admin = require("firebase-admin");
admin.initializeApp();
const db = admin.firestore();

exports.postMessage = async (req, res) => {
    try {
        const { convoId, msg, meta, createdAt } = req.body;

        if (!convoId) return res.status(400).json({ error: "Missing convoId" });
        if (!msg) return res.status(400).json({ error: "Missing msg" });
        if (!meta) return res.status(400).json({ error: "Missing meta" });

        const payload = {
            msg,
            meta,
            createdAt: createdAt ?? Date.now(),
            serverAt: admin.firestore.FieldValue.serverTimestamp(),
        };

        const messagesRef = db.collection("conversations").doc(convoId).collection("messages");
        const docRef = await messagesRef.add(payload);

        return res.json({ id: docRef.id, ...payload });

    } catch (err) {
        console.error("postMessage backend error:", err);
        return res.status(500).json({ error: "Internal error" });
    }
};
