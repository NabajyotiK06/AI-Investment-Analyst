# AI Investment Analyst

## Overview

The AI Investment Analyst is an intelligent web application that researches, analyzes, and makes data-driven investment decisions on companies. Given a company name, it autonomously searches the web for live news and financial performance, analyzes the market sentiment using Google's latest Gemini AI models, and outputs a decisive "Invest" or "Pass" verdict alongside a detailed, logical reasoning summary.

## How to Run It

### Prerequisites
- Node.js (v18+)
- A Google API Key with access to the Gemini API (Google AI Studio)

### Local Setup (Development)

1. **Clone the repository** and open a terminal in the root directory.
2. **Backend Setup**:
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in the `/backend` directory and add your Google API key:
   ```env
   GOOGLE_API_KEY=your_gemini_api_key_here
   PORT=5000
   ```
   Start the backend server:
   ```bash
   npm run dev
   ```

3. **Frontend Setup**:
   Open a second terminal, navigate to the frontend, install dependencies, and run:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

### Deployment (Render)
The project is configured to run as a **Single Web Service** on Render, eliminating CORS issues and keeping hosting free.
- **Environment**: Node
- **Build Command**: `cd frontend && npm install && npm run build && cd ../backend && npm install --legacy-peer-deps`
- **Start Command**: `cd backend && npm start`
- **Environment Variables**: Add `GOOGLE_API_KEY` to Render's environment config.

## How it Works (Architecture)

The project uses a decoupled client-server architecture merged into a monolithic deployment:
- **Frontend**: A sleek, responsive React application built with Vite and TypeScript. It features a stunning dark mode UI with glassmorphism and real-time loading state animations. Vanilla CSS is used for maximum control.
- **Backend**: An Express.js Node server acting as the API layer and static file server for production.
- **AI Engine**: Powered by **LangChain.js** and **LangGraph.js**, it orchestrates a multi-step agent workflow:
  1. **Research Node**: Uses `DuckDuckGoSearch` to scrape live, real-time web results for the given company.
  2. **Analyze Node**: Feeds the raw search data to **Gemini 2.5 Flash** to extract sentiment, risks, and financial health into a structured summary.
  3. **Decision Node**: A final LLM pass with temperature `0` forces the model into a strict Zod-enforced JSON schema, demanding a binary "Invest" or "Pass" decision and a concise reasoning paragraph.

## Key Decisions & Trade-offs

- **Decoupled yet Monolithic**: I chose to separate the frontend (Vite/React) and backend (Express) during development for hot-reloading benefits, but configured Express to serve the static Vite build in production. **Why?** It entirely bypasses cross-origin (CORS) setup complexities and allows the entire app to be hosted on a single free Render instance.
- **Vanilla CSS over Tailwind**: Built the entire UI using pure CSS with CSS variables. **Why?** To demonstrate strong fundamental styling skills, deliver a highly customized glassmorphic aesthetic (blobs, animations, blurs), and keep the DOM clean of utility classes.
- **DuckDuckGo over Google Custom Search**: Chose the free DuckDuckGo scraper tool over a paid Search API. **Trade-off**: It's free and requires no API keys, but is subject to strict rate limits. To mitigate this, I condensed parallel search queries into a single comprehensive query and wrapped it in a fallback `try/catch` block.
- **Gemini 2.5 Flash over 1.5/Pro**: Upgraded to the bleeding-edge Gemini 2.5 Flash model. **Why?** It is insanely fast and highly capable of adhering to strict JSON schemas required by LangChain's structured output parsers.

## Example Runs

### Example 1: NVIDIA
- **Decision**: `INVEST`
- **Reasoning**: NVIDIA continues to dominate the AI chip market with record-breaking quarterly revenue, driven by insatiable demand for its Hopper and Blackwell GPUs. Despite high valuation multiples, the company's near-monopoly in data center infrastructure and aggressive roadmap outweigh short-term macroeconomic risks.
- **Analysis summary**: Strong bullish sentiment. Market share > 80% in AI accelerators.

### Example 2: Peloton
- **Decision**: `PASS`
- **Reasoning**: Peloton faces declining subscriber growth, ongoing cash flow concerns, and heavy competition in the connected fitness space. While restructuring efforts and cost-cutting are underway, the lack of a clear path to sustained profitability makes it too risky for investment at this time.
- **Analysis summary**: Bearish sentiment. High churn rate and bloated inventory levels.

## What I Would Improve With More Time

1. **Financial APIs**: Swap DuckDuckGo with a dedicated financial API (like AlphaVantage or Yahoo Finance) to pull hard numbers (P/E ratios, earnings history, balance sheets) rather than relying purely on news sentiment.
2. **Streaming Responses**: Implement Server-Sent Events (SSE) or WebSockets to stream the LLM's thought process token-by-token to the frontend for a more interactive experience.
3. **Caching**: Implement a Redis or local cache layer for recent company analyses to avoid hitting the LLM and search rate limits for identical queries made within the same day.
4. **Interactive Charts**: Pass historical stock price data to the frontend and render interactive charts using Recharts or Chart.js alongside the AI's decision.

## Developer

Built by **Nabajyoti Kalita**.
