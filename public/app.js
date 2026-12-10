const ACTIVITIES = [
  "Tir de mousquet",
  "Parade militaire",
  "Visite guidée",
  "Atelier de tambour",
];

const container = document.getElementById("activities");
const sizeEl = document.getElementById("size");
const messageEl = document.getElementById("message");

let groupSize = 1;

function updateSize(value) {
  groupSize = Math.max(1, value);
  sizeEl.textContent = groupSize;
}

document.getElementById("plus").addEventListener("click", () => updateSize(groupSize + 1));
document.getElementById("minus").addEventListener("click", () => updateSize(groupSize - 1));

function showMessage(text, isError) {
  messageEl.textContent = text;
  messageEl.className = isError ? "message error" : "message ok";
}

async function addVisitors(activity) {
  try {
    const response = await fetch("/api/visits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ activity, count: groupSize }),
    });
    const data = await response.json();

    if (!response.ok) {
      showMessage(data.error || "Erreur lors de l'enregistrement.", true);
      return;
    }

    showMessage(`${groupSize} visiteur(s) ajouté(s) à « ${activity} ».`, false);
    updateSize(1);
  } catch (err) {
    showMessage("Impossible de joindre le serveur.", true);
  }
}

ACTIVITIES.forEach((activity) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "activity";
  button.textContent = activity;
  button.addEventListener("click", () => addVisitors(activity));
  container.appendChild(button);
});