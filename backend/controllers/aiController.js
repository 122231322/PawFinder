
const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

exports.chatWithAI = async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || typeof message !== 'string' || !message.trim()) {
            return res.status(400).json({
                error: 'Please enter a message.',
            });
        }

        if (message.length > 2000) {
            return res.status(400).json({
                error: 'Message is too long. Please keep it under 2000 characters.',
            });
        }

        const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents: message.trim(),
            config: {
                systemInstruction:
                    'You are PawFinder, a friendly and helpful pet adoption assistant. Help users with pet adoption, responsible pet care, and lost and found pets. Keep answers SHORT: usually 2-4 sentences. Use simple language and avoid long lists unless specifically requested. Be warm, clear, and conversational. Do not pretend to be a veterinarian. For medical concerns, recommend contacting a qualified veterinarian.',
            },
        });

        return res.status(200).json({
            reply: response.text,
        });

    } catch (error) {
        console.error('AI assistant error:', error.message);

        return res.status(500).json({
            error: 'The AI assistant is temporarily unavailable. Please try again.',
        });
    }
};
