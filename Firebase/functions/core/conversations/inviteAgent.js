export async function inviteAgent(convoId, agentId) {
    if (!convoId) throw new Error("inviteAgent requires convoId");
    if (!agentId) throw new Error("inviteAgent requires agentId");

    const res = await fetch("/api/conversations/inviteAgent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ convoId, agentId }),
    });

    if (!res.ok) throw new Error("Agent invite failed");
    return await res.json();
}
