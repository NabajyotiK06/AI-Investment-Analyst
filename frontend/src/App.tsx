import React, { useState } from "react";
import { Search, Activity, BrainCircuit, CheckCircle2, ChevronRight } from "lucide-react";
import "./index.css";

export default function App() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<any>(null);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    "Initiating web search for recent news and financials...",
    "Analyzing market sentiment and potential risks...",
    "Formulating final investment decision..."
  ];

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    setLoading(true);
    setError("");
    setResult(null);
    setCurrentStep(0);

    // Simulate progress steps
    const interval = setInterval(() => {
      setCurrentStep(prev => (prev < 2 ? prev + 1 : prev));
    }, 4000);

    try {
      const res = await fetch("http://localhost:5000/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ companyName: query })
      });

      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Failed to research company");
      }

      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      clearInterval(interval);
      setLoading(false);
      setCurrentStep(2);
    }
  };

  return (
    <>
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      
      <main className="container">
        <div className="hero">
          <h1>AI Investment Analyst</h1>
          <p>Enter a company name to get an instant, data-driven investment decision.</p>
        </div>

        <form onSubmit={handleSearch} className="search-box">
          <input 
            type="text" 
            className="search-input" 
            placeholder="e.g. NVIDIA, Tesla, Apple..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={loading}
          />
          <button type="submit" className="search-btn" disabled={loading || !query}>
            {loading ? <Activity size={20} className="animate-spin" /> : <Search size={20} />}
            {loading ? "Researching..." : "Analyze"}
          </button>
        </form>

        {error && (
          <div style={{ color: "var(--danger)", marginTop: "1.5rem", textAlign: "center", background: "rgba(239, 68, 68, 0.1)", padding: "1rem", borderRadius: "12px", border: "1px solid rgba(239, 68, 68, 0.3)" }}>
            {error}
          </div>
        )}

        {loading && !result && (
          <div className="loading-state">
            {steps.map((step, idx) => (
              <div key={idx} className={`log-item ${idx === currentStep ? 'active' : ''}`} style={{ opacity: idx <= currentStep ? 1 : 0.4 }}>
                {idx < currentStep ? (
                  <CheckCircle2 size={24} color="var(--success)" />
                ) : (
                  <BrainCircuit size={24} className={idx === currentStep ? 'animate-pulse' : ''} color={idx === currentStep ? 'var(--accent)' : 'currentColor'} />
                )}
                <span style={{ fontWeight: idx === currentStep ? 600 : 400 }}>{step}</span>
              </div>
            ))}
          </div>
        )}

        {result && !loading && (
          <div className="result-card">
            <div className={`decision-badge decision-${result.decision}`}>
              {result.decision}
            </div>

            <div className="section-title">Reasoning</div>
            <div className="content-block">{result.reasoning}</div>

            <div className="section-title">Analysis Summary</div>
            <div className="content-block" style={{ fontSize: "0.95rem", opacity: 0.9 }}>
              {result.analysis}
            </div>
            

          </div>
        )}
      </main>
    </>
  );
}
