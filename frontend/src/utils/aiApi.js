const API_BASE = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'
    }/api/ai`;

export async function sendAIMessage(message) {
    const response = await fetch(`${API_BASE}/chat`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'The AI assistant is unavailable.');
    }

    return data.reply;
}