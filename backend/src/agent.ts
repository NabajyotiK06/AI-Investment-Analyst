import { Annotation, StateGraph, START, END } from "@langchain/langgraph";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { DuckDuckGoSearch } from "@langchain/community/tools/duckduckgo_search";
import { z } from "zod";

export const AgentState = Annotation.Root({
  companyName: Annotation<string>(),
  researchData: Annotation<string>(),
  analysis: Annotation<string>(),
  decision: Annotation<"Invest" | "Pass" | "">(),
  reasoning: Annotation<string>(),
  logs: Annotation<string[]>({
    reducer: (x, y) => x.concat(y),
    default: () => [],
  }),
});

export type State = typeof AgentState.State;

const searchNode = async (state: State) => {
  console.log(`Researching: ${state.companyName}`);
  const searchTool = new DuckDuckGoSearch({ maxResults: 3 });
  
  const query = `${state.companyName} recent news financial performance market sentiment risks`;
  
  let combinedResearch = "";
  try {
    const result = await searchTool.invoke(query);
    combinedResearch = `Web Search Results:\n${result}`;
  } catch (error: any) {
    console.error("DuckDuckGo Error:", error.message);
    combinedResearch = `Could not fetch live web data due to rate limiting. Relying on LLM's internal knowledge base for ${state.companyName}.`;
  }
  
  return {
    researchData: combinedResearch,
    logs: [`Completed web search for ${state.companyName}.`]
  };
};

const analyzeNode = async (state: State) => {
  console.log(`Analyzing: ${state.companyName}`);
  const llm = new ChatGoogleGenerativeAI({ 
    model: "gemini-2.5-flash", 
    temperature: 0.2,
    apiKey: process.env.GOOGLE_API_KEY
  });
  
  const prompt = `You are an expert financial analyst. Analyze the following research data for ${state.companyName}.
Summarize the key strengths, weaknesses, and potential risks. 

Research Data:
${state.researchData}

Provide a concise, professional analysis.`;

  const response = await llm.invoke(prompt);
  
  return {
    analysis: response.content as string,
    logs: [`Generated financial analysis for ${state.companyName}.`]
  };
};

const decisionNode = async (state: State) => {
  console.log(`Making decision for: ${state.companyName}`);
  const llm = new ChatGoogleGenerativeAI({ 
    model: "gemini-2.5-flash", 
    temperature: 0,
    apiKey: process.env.GOOGLE_API_KEY
  });
  
  const structuredLlm = llm.withStructuredOutput(
    z.object({
      decision: z.enum(["Invest", "Pass"]).describe("The final investment decision"),
      reasoning: z.string().describe("Detailed reasoning explaining why this decision was made based on the analysis.")
    }),
    { name: "InvestmentDecision" }
  );

  const prompt = `Based on the following analysis of ${state.companyName}, make a final investment decision.
You must choose either "Invest" or "Pass" and provide detailed reasoning.

Analysis:
${state.analysis}
`;

  const result = await structuredLlm.invoke(prompt);
  
  return {
    decision: result.decision as "Invest" | "Pass",
    reasoning: result.reasoning,
    logs: [`Final decision reached: ${result.decision}.`]
  };
};

const workflow = new StateGraph(AgentState)
  .addNode("research", searchNode)
  .addNode("analyze", analyzeNode)
  .addNode("makeDecision", decisionNode)
  .addEdge(START, "research")
  .addEdge("research", "analyze")
  .addEdge("analyze", "makeDecision")
  .addEdge("makeDecision", END);

export const investmentAgent = workflow.compile();
