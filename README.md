# AI Investment Analyst

An intelligent web application that researches, analyzes, and makes data-driven investment decisions on companies using live web search and the Gemini AI model.

## Architecture

This project uses a decoupled client-server architecture:

- **Frontend (`/frontend`)**: A sleek, modern React application built with Vite, TypeScript, and pure CSS. It features a stunning dark mode UI with glassmorphism and subtle animations.
- **Backend (`/backend`)**: A robust Node.js and Express server that powers the AI agent. 
- **AI Engine**: Powered by **LangChain** and **LangGraph**, it orchestrates the entire research workflow:
  1. Searches DuckDuckGo for live news, financial performance, and market sentiment.
  2. Uses Google's **Gemini 2.5 Flash** model to analyze the raw research data.
  3. Uses structured output generation to make a final "Invest" or "Pass" decision with detailed reasoning.

## Prerequisites

- Node.js (v18+)
- A Google API Key with access to the Gemini API (Google AI Studio)

## Setup Instructions

### 1. Backend Setup

Open a terminal and navigate to the backend directory:
```bash
cd backend
npm install
```

Configure your environment variables:
Create a `.env` file in the `/backend` directory and add your Google API key:
```env
GOOGLE_API_KEY=your_gemini_api_key_here
PORT=5000
```

Start the backend development server:
```bash
npm run dev
```
The backend will run on `http://localhost:5000`.

### 2. Frontend Setup

Open a second terminal and navigate to the frontend directory:
```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm run dev
```
The frontend will typically run on `http://localhost:5173`.

## Usage

1. Open the frontend URL in your browser.
2. Enter a company name (e.g., NVIDIA, Tesla, Apple) into the search bar.
3. Click "Analyze" and watch the agent perform live web research, process the data, and deliver a final investment verdict!

## Technologies Used

- **React** (Vite + TypeScript)
- **Node.js / Express**
- **LangChain.js / LangGraph.js**
- **Google Generative AI (Gemini)**
- **DuckDuckGo Search**
- **Vanilla CSS (No Tailwind)**
