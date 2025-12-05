export async function deleteConversation(convoId) {
    if (!convoId) throw new Error("deleteConversation requires convoId");

    const res = await fetch("/api/conversations/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ convoId }),
    });

    if (!res.ok) throw new Error("Delete failed");
    return await res.json();
}
