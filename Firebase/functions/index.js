// functions/index.js
// Backend entrypoint — thin REST handlers calling modular conversation logic

const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();
const db = admin.firestore();

// Import canonical backend ops from the shared core module
const {
    createConversation,
    postMessage,
    inviteAgent,
    updateConversation,
    deleteConversation
} = require("./core/conversations");


// Helper: validate POST-only endpoints
function assertPost(req, res) {
    if (req.method !== "POST") {
        res.status(405).json({ error: "Method not allowed" });
        return false;
    }
    return true;
}


// ===============================
// POST /api/conversations/create
// ===============================
exports.createConversation = functions.https.onRequest(async (req, res) => {
    if (!assertPost(req, res)) return;

    try {
        const result = await createConversation({ db });
        res.json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Create failed" });
    }
});


// ===============================
// POST /api/conversations/postMessage
// ===============================
exports.postMessage = functions.https.onRequest(async (req, res) => {
    if (!assertPost(req, res)) return;

    try {
        const { convoId, msg, meta } = req.body;
        const sender = req.headers["x-user-id"] || "system";

        const result = await postMessage({ db, convoId, msg, meta, sender });
        res.json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Post failed" });
    }
});


// ===============================
// POST /api/conversations/inviteAgent
// ===============================
exports.inviteAgent = functions.https.onRequest(async (req, res) => {
    if (!assertPost(req, res)) return;

    try {
        const { convoId, agentId } = req.body;
        await inviteAgent({ db, convoId, agentId });
        res.json({ ok: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Invite failed" });
    }
});


// ===============================
// POST /api/conversations/update
// ===============================
exports.updateConversation = functions.https.onRequest(async (req, res) => {
    if (!assertPost(req, res)) return;

    try {
        const { convoId, update } = req.body;
        await updateConversation({ db, convoId, update });
        res.json({ ok: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Update failed" });
    }
});


// ===============================
// POST /api/conversations/delete
// ===============================
exports.deleteConversation = functions.https.onRequest(async (req, res) => {
    if (!assertPost(req, res)) return;

    try {
        const { convoId } = req.body;
        await deleteConversation({ db, convoId });
        res.json({ ok: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Delete failed" });
    }
});
