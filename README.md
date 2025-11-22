# FeedbackFlow 🚀

**FeedbackFlow** is an intelligent, real-time Customer Intelligence Dashboard that leverages modern AI to analyze customer feedback instantly. It demonstrates the power of combining **Hugging Face** models with a premium, responsive web interface.

![FeedbackFlow Dashboard](https://via.placeholder.com/800x400?text=FeedbackFlow+Dashboard+Preview)

## ✨ Features

- **🔴 Real-Time Live Feed**: Simulates a stream of incoming customer feedback using Server-Sent Events (SSE).
- **🧠 AI-Powered Analysis**:
  - **Sentiment Analysis**: Instantly detects if feedback is Positive, Negative, or Neutral using `distilbert-base-uncased-finetuned-sst-2-english`.
  - **Smart Classification**: Automatically categorizes feedback (e.g., "Billing", "Product", "Support") using Zero-Shot Classification (`facebook/bart-large-mnli`).
- **✍️ AI Response Drafting**: Generates context-aware response drafts for support agents using **GPT-2**.
- **🎨 Premium UI**: Built with **React** and **TailwindCSS v4**, featuring a modern "Glassmorphism" aesthetic, dark mode, and smooth micro-interactions.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), TailwindCSS (v4), PostCSS
- **Backend**: Node.js, Express
- **AI/ML**: Hugging Face Inference API

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- (Optional) Hugging Face Access Token (for higher API rate limits)

### 1. Setup Backend
The backend serves the API and simulates the live data stream.

```bash
cd server
npm install

# Optional: Create a .env file and add your Hugging Face token
# echo "HF_TOKEN=your_token_here" > .env

npm start
```
*Server runs on `http://localhost:5001`*

### 2. Setup Frontend
The frontend is the dashboard interface.

```bash
cd client
npm install
npm run dev
```
*Client runs on `http://localhost:5173`*

## 📖 Usage

1. Open the dashboard at `http://localhost:5173`.
2. Watch the **Live Feed** populate with simulated customer feedback.
3. **Click** on any feedback card to open the **AI Inspector**.
4. View the detected **Sentiment** and **Topic**.
5. Watch **GPT-2** draft a suggested response in real-time.
6. Use the Sidebar to navigate between the Dashboard, Full Feed History, and Settings.

## 🔮 Future Improvements

- [ ] Integrate a real database (MongoDB/PostgreSQL) to persist feedback.
- [ ] Add user authentication.
- [ ] Fine-tune the GPT-2 model on specific customer support datasets.
- [ ] Add more visualization charts for trends over time.

---
*Built for the 2025 AI Portfolio Challenge.*
