import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { investmentAgent } from "./agent";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post("/api/research", async (req, res) => {
  try {
    const { companyName } = req.body;

    if (!companyName) {
      return res.status(400).json({ error: "Company name is required" });
    }

    const initialState = {
      companyName,
      researchData: "",
      analysis: "",
      decision: "" as "Invest" | "Pass" | "",
      reasoning: "",
      logs: []
    };

    const finalState = await investmentAgent.invoke(initialState);

    return res.json({
      success: true,
      decision: finalState.decision,
      reasoning: finalState.reasoning,
      logs: finalState.logs,
      researchData: finalState.researchData,
      analysis: finalState.analysis
    });

  } catch (error: any) {
    console.error("Agent Error:", error);
    return res.status(500).json({ error: error.message || "An error occurred during research" });
  }
});

// Serve frontend static files in production
const frontendPath = path.join(__dirname, "../../frontend/dist");
app.use(express.static(frontendPath));

app.get(/^.*$/, (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
