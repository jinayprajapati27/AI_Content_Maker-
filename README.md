# AI_Content_Maker 🚀

AI Content Maker is a premium, high-performance content generation tool built with **Node.js**, **Express**, and **Google Gemini AI**. It features a state-of-the-art "Obsidian Emerald" UI designed to provide a professional and immersive experience for content creators.

## 🔗 Live Demo

Experience the AI Content Maker live here: [https://ai-content-maker-orpin.vercel.app/](https://ai-content-maker-orpin.vercel.app/)

## ✨ Features

- **Obsidian Emerald UI**: A sophisticated dark-mode aesthetic with glassmorphic cards and vibrant emerald accents.
- **Intelligent Generation**: Powered by the latest `gemini-2.5-flash-lite` model for high-speed, human-like content creation.
- **Catchy Blog Content**: Generates 3 catchy titles and a professional introductory paragraph with SEO-friendly structure.
- **Markdown Support**: Outputs are rendered using `marked.js` for perfect formatting.
- **Responsive Design**: Fully optimized for both desktop and mobile high-end editorial experiences.

## 🛠️ Technology Stack

- **Backend**: [Node.js](https://nodejs.org/) & [Express](https://expressjs.com/)
- **Frontend**: [EJS](https://ejs.co/) (Embedded JavaScript templates)
- **Styling**: Vanilla CSS3 (Luminescent Monolith system)
- **AI Engine**: [Google Generative AI](https://ai.google.dev/)
- **Icons & Typography**: Lucide-inspired SVG icons & [Inter Font Family](https://fonts.google.com/specimen/Inter)

## 📁 File Structure

```text
AI_ContentMaker/
├── public/
│   └── style.css          # Premium Obsidian Emerald design system
├── routes/
│   └── aiRoutes.js       # AI generation logic and express routing
├── views/
│   └── content.ejs        # Main application UI template
├── .env                   # Environment variables (API Keys)
├── package.json           # Dependencies and scripts
└── server.js              # Application entry point & configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js installed on your system.
- A **Google Gemini API Key** (from [Google AI Studio](https://aistudio.google.com/)).

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/AI_ContentMaker.git
   cd AI_ContentMaker
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory and add your API key:
   ```env
   PORT=8000
   GEMINI_API_KEY=YOUR_GEMINI_API_KEY_HERE
   ```

4. **Start the application**:
   ```bash
   npm start
   ```
   Open `http://localhost:8000` in your browser.

## 🎨 Design System

The platform follows the **Obsidian Emerald** design philosophy:
- **Canvas**: Deep Slate (`#0d1321`) for immersion.
- **Highlights**: Emerald Green (`#10b981`) for a rare, valuable aesthetic.
- **Interaction**: 24px blur glassmorphism and emerald outer glows on hover.

## 📄 License

This project is licensed under the [ISC License](LICENSE).
