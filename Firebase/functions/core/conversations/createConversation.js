// functions/core/conversations/createConversation.js
// Pure backend logic for creating a conversation
// No HTTP logic, no request/response — just the operation itself.

module.exports = async function createConversation({ db }) {
    const convo = {
        createdAt: Date.now(),
        participants: [],
        lastMessage: null,
        updatedAt: Date.now()
    };

    const ref = await db.collection("conversations").add(convo);

    return { id: ref.id };
};
