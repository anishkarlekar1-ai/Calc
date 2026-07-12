# Calc

A calculator that uses the Claude API to break a math problem into its **Given** data and **To Find** goal, then generates the step-by-step **algorithm** that gets you from one to the other — with a final computed answer.

## How it works

1. You paste in a math (or physics) word problem.
2. The backend sends it to Claude with a structured-output schema, asking it to:
   - extract every piece of `given` data,
   - state the `to_find` goal,
   - work out an ordered `algorithm` of steps (formula + result at each step),
   - and give the `final_answer`.
3. The frontend renders that breakdown.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and add your Anthropic API key (get one at https://console.anthropic.com/settings/keys):

   ```bash
   cp .env.example .env
   ```

3. Run the server:

   ```bash
   npm start
   ```

4. Open http://localhost:3000

## Project structure

```
server.js        Express app + /api/solve endpoint
solve.js         Claude API call + JSON schema for the response
public/          Frontend (plain HTML/CSS/JS)
```
