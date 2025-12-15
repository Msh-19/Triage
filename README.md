# AI Customer Support Triage

🚀 **Instant Analysis for Support Teams**

A privacy-focused, stateless AI assistant that triages customer support messages in real-time. Built with Next.js and Google Gemini.

## 🎯 Project Goal

To provide support agents with an instant "second opinion" on customer messages, analyzing:
- **Urgency**: Critical | High | Medium | Low
- **Category**: Billing | Bug | Account | Feature Request | General
- **Sentiment**: Positive | Neutral | Negative
- **Suggested Response**: A professional, empathetic draft reply.
- **Internal Notes**: Actionable advice for the agent.

## ✨ Key Features

- **Stateless & Private**: No customer data is ever saved to a database. All processing happens in-memory.
- **AI-Powered**: Uses Google's **Gemini 1.5 Flash** for rapid, accurate analysis.
- **Strict Output**: Enforces valid JSON responses using `Zod` schema validation.
- **Instant UI**: Glassmorphic, dark-mode interface designed for speed and clarity.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + CSS Variables
- **AI Provider**: [Google Gemini API](https://ai.google.dev/)
- **Validation**: [Zod](https://zod.dev/)

## 🚀 Getting Started

### Prerequisites

1.  A [Google Gemini API Key](https://aistudio.google.com/app/apikey).
2.  Node.js 18+ installed.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/ai-triage.git
    cd ai-triage
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env.local` file in the root directory:
    ```bash
    GEMINI_API_KEY=your_actual_api_key_here
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

5.  **Open the app:**
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Usage Guide

1.  **Paste a Message**: Copy a customer email or chat message into the main text area.
2.  **Add Context (Optional)**: Specify the Product Name or Channel (e.g., "Email") for more tailored results.
3.  **Click "Analyse Message"**: The AI will process the text (typically < 2 seconds).
4.  **Review Results**:
    - Check the **Urgency Badge** to prioritize work.
    - Copy the **Suggested Response** to your clipboard.
    - Read **Internal Notes** for handling specific issues.

## 🛡️ Privacy & Design Decisions

- **Why Stateless?** To eliminate compliance risks (GDPR/CCPA) and ensure zero data retention.
- **Why Gemini Flash?** Selected for its speed and low latency, essential for real-time tools.
- **Why Strict JSON?** To ensure the UI never breaks due to malformed AI responses.

## 🤝 Contributing

1.  Fork the repo.
2.  Create a feature branch (`git checkout -b feature/amazing-feature`).
3.  Commit your changes.
4.  Open a Pull Request.

---

Built with ❤️ by Mohammed
