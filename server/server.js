const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const axios = require('axios');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Hugging Face API URL and Token (Optional but recommended)
const HF_API_URL = "https://api-inference.huggingface.co/models";
const HF_TOKEN = process.env.HF_TOKEN;

const headers = HF_TOKEN ? { Authorization: `Bearer ${HF_TOKEN}` } : {};

// Mock Data Generator for Live Feed
const generateMockFeedback = () => {
    const sentiments = ['positive', 'negative', 'neutral'];
    const topics = ['Billing', 'Support', 'Product', 'Feature Request'];
    const messages = [
        "I love the new feature! It's exactly what I needed.",
        "The billing process is so confusing. I was charged twice.",
        "Support took 3 days to reply. Unacceptable.",
        "Can you add a dark mode? My eyes hurt.",
        "Great work on the update, very smooth.",
        "The app keeps crashing on login.",
        "Pricing is a bit steep for what you get.",
        "Best customer service I've ever experienced!"
    ];

    return {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        message: messages[Math.floor(Math.random() * messages.length)],
        user: `User${Math.floor(Math.random() * 1000)}`,
        // These will be filled by AI in the real flow, but mocked here for initial stream
        initialSentiment: sentiments[Math.floor(Math.random() * sentiments.length)],
    };
};

// Routes

// 1. Analyze Sentiment & Classification
app.post('/api/analyze', async (req, res) => {
    const { text } = req.body;

    if (!text) return res.status(400).json({ error: "Text is required" });

    try {
        // Sentiment Analysis (DistilBERT)
        const sentimentResponse = await axios.post(
            `${HF_API_URL}/distilbert-base-uncased-finetuned-sst-2-english`,
            { inputs: text },
            { headers }
        );

        // Zero-Shot Classification (BART)
        const classificationResponse = await axios.post(
            `${HF_API_URL}/facebook/bart-large-mnli`,
            {
                inputs: text,
                parameters: { candidate_labels: ['Billing', 'Support', 'Product', 'Feature Request', 'Bug'] }
            },
            { headers }
        );

        // Process Sentiment
        // HF returns [[{label: 'POSITIVE', score: 0.9}, ...]]
        const sentimentData = sentimentResponse.data[0];
        const topSentiment = sentimentData.reduce((prev, current) => (prev.score > current.score) ? prev : current);
        const sentiment = topSentiment.label.toLowerCase();

        // Process Classification
        // HF returns { labels: [...], scores: [...] }
        const classData = classificationResponse.data;
        const classification = classData.labels[0]; // Top label

        res.json({
            sentiment,
            classification,
            confidence: topSentiment.score
        });
    } catch (error) {
        console.error("Analysis Error:", error.response ? error.response.data : error.message);
        // Fallback to mock if API fails (e.g. rate limit)
        res.json({
            sentiment: 'neutral',
            classification: 'General',
            confidence: 0.0,
            error: "API Rate Limit or Error"
        });
    }
});

// 2. Generate Response (GPT-2)
app.post('/api/generate', async (req, res) => {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: "Text is required" });

    try {
        const response = await axios.post(
            `${HF_API_URL}/openai-community/gpt2`,
            {
                inputs: `Customer: ${text}\nSupport Agent:`,
                parameters: { max_new_tokens: 50, return_full_text: false }
            },
            { headers }
        );

        // GPT-2 often returns the full text or just the completion depending on params.
        // With return_full_text: false, it should be just the new part.
        let suggestion = response.data[0].generated_text.trim();

        // Cleanup if it cuts off
        if (suggestion.includes('\n')) suggestion = suggestion.split('\n')[0];

        res.json({ suggestion });
    } catch (error) {
        console.error("Generation Error:", error.response ? error.response.data : error.message);
        res.status(500).json({ error: "Failed to generate response" });
    }
});

// 3. Stream (Simulated SSE)
app.get('/api/stream', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const sendEvent = (data) => {
        res.write(`data: ${JSON.stringify(data)}\n\n`);
    };

    const intervalId = setInterval(() => {
        const mockData = generateMockFeedback();
        sendEvent(mockData);
    }, 5000); // Send new feedback every 5 seconds

    req.on('close', () => {
        clearInterval(intervalId);
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
