const problemInput = document.getElementById("problem-input");
const solveBtn = document.getElementById("solve-btn");
const resultSection = document.getElementById("result");
const givenList = document.getElementById("given-list");
const toFind = document.getElementById("to-find");
const algorithmList = document.getElementById("algorithm-list");
const finalAnswer = document.getElementById("final-answer");
const status = document.getElementById("status");

function setStatus(message, isError = false) {
  status.textContent = message;
  status.classList.toggle("error", isError);
}

function renderResult(data) {
  givenList.innerHTML = "";
  for (const item of data.given) {
    const li = document.createElement("li");
    li.textContent = `${item.label}: ${item.value}`;
    givenList.appendChild(li);
  }

  toFind.textContent = data.to_find;

  algorithmList.innerHTML = "";
  for (const step of data.algorithm) {
    const li = document.createElement("li");

    const action = document.createElement("div");
    action.textContent = step.action;
    li.appendChild(action);

    if (step.formula) {
      const formula = document.createElement("div");
      formula.className = "algo-formula";
      formula.textContent = step.formula;
      li.appendChild(formula);
    }

    if (step.result) {
      const result = document.createElement("div");
      result.className = "algo-result";
      result.textContent = `= ${step.result}`;
      li.appendChild(result);
    }

    algorithmList.appendChild(li);
  }

  finalAnswer.textContent = data.final_answer;
  resultSection.classList.remove("hidden");
}

async function solve() {
  const problem = problemInput.value.trim();
  if (!problem) {
    setStatus("Enter a problem first.", true);
    return;
  }

  solveBtn.disabled = true;
  resultSection.classList.add("hidden");
  setStatus("Solving…");

  try {
    const res = await fetch("/api/solve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ problem }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

    renderResult(data);
    setStatus("");
  } catch (err) {
    setStatus(err.message, true);
  } finally {
    solveBtn.disabled = false;
  }
}

solveBtn.addEventListener("click", solve);
problemInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
    solve();
  }
});
