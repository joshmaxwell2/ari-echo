export async function updateConversation(convoId, data) {
    if (!convoId) throw new Error("updateConversation requires convoId");

    const res = await fetch("/api/conversations/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ convoId, data }),
    });

    if (!res.ok) throw new Error("Conversation update failed");
    return await res.json();
}
