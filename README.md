# AutoInsight Viewer Pro

A premium analytics dashboard that dynamically visualizes insights from AutoInsight Engine.

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- npm or yarn

### 2. Installation
```bash
npm install
```

### 3. Configuration
To enable the AI Chat and Automated Insights, create a `.env` file in the root directory and add your Gemini API key:

1. Create a file named `.env` in the root folder (where `package.json` is).
2. Add the following line:
```env
VITE_GEMINI_API_KEY=your_actual_api_key_here
```
3. Restart your dev server (`npm run dev`).

> [!TIP]
> You can get a free Gemini API key from the [Google AI Studio](https://aistudio.google.com/).

### 4. Running the App
```bash
npm run dev
```

## 🛠️ Key Features
- **Dual Data Integration**: Upload JSON analytics and raw CSV datasets simultaneously.
- **Gemini AI Assistant**: Data-aware chat with automated insight discovery.
- **High-Quality Export**: Top-right PDF export for professional reporting.
- **Dynamic Charting**: Automatically handles multiple data types and chart styles.
