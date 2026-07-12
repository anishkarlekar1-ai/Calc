import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

const RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    given: {
      type: "array",
      description: "Every piece of data stated or implied by the problem, as separate items.",
      items: {
        type: "object",
        properties: {
          label: { type: "string", description: "Short name of the quantity, e.g. \"Initial velocity (u)\"" },
          value: { type: "string", description: "Its stated value with units, e.g. \"20 m/s\"" },
        },
        required: ["label", "value"],
        additionalProperties: false,
      },
    },
    to_find: {
      type: "string",
      description: "What the problem asks to solve for, in one sentence.",
    },
    algorithm: {
      type: "array",
      description: "Ordered steps that lead from the Given data to the To Find quantity.",
      items: {
        type: "object",
        properties: {
          step: { type: "integer" },
          action: { type: "string", description: "What this step does and why." },
          formula: { type: "string", description: "The equation used, with values substituted in. Empty string if none." },
          result: { type: "string", description: "The numeric/symbolic result of this step, with units. Empty string if none." },
        },
        required: ["step", "action", "formula", "result"],
        additionalProperties: false,
      },
    },
    final_answer: {
      type: "string",
      description: "The final answer to the To Find question, with correct units.",
    },
  },
  required: ["given", "to_find", "algorithm", "final_answer"],
  additionalProperties: false,
};

const SYSTEM_PROMPT = `You are a meticulous math and physics problem solver used inside a calculator app.

Given a word problem, you must:
1. Extract every piece of "Given" data stated or clearly implied by the problem (include units).
2. State the "To Find" — what the problem is actually asking for.
3. Design an algorithm: an ordered list of steps that gets from the Given data to the To Find quantity, showing the formula used and the substituted/simplified result at each step. Do the arithmetic carefully and correctly.
4. State the final answer with correct units, and round sensibly.

If the problem is ambiguous or missing data needed to solve it, still fill in "given" and "to_find" as best as you can determine, note the missing/assumed data as a given item (e.g. "Assumption: ..."), and explain in the algorithm steps what assumption was made.

Respond only in the structured JSON format requested — no prose outside of it.`;

export async function solveProblem(problem) {
  const response = await client.messages.create({
    model: "claude-opus-4-8",
    max_tokens: 4096,
    thinking: { type: "adaptive" },
    output_config: {
      effort: "high",
      format: {
        type: "json_schema",
        schema: RESPONSE_SCHEMA,
      },
    },
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: problem }],
  });

  const textBlock = response.content.find((block) => block.type === "text");
  if (!textBlock) {
    throw new Error("No response received from the model.");
  }
  return JSON.parse(textBlock.text);
}
