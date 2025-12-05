// functions/core/conversations/index.js
// Re-exports all conversation backend operations

module.exports = {
    createConversation: require("./createConversation.js"),
    postMessage: require("./postMessage.js"),
    inviteAgent: require("./inviteAgent.js"),
    updateConversation: require("./updateConversation.js"),
    deleteConversation: require("./deleteConversation.js"),
};
