const rowsEl = document.getElementById("rows");
const grandTotalEl = document.getElementById("grand-total");
const messageEl = document.getElementById("message");
const dateEl = document.getElementById("date");
const dateInput = document.getElementById("date-input");

function today() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

dateInput.value = today();

async function loadTotals() {
  try {
    const response = await fetch(`/api/visits/totals?date=${dateInput.value}`);
    const data = await response.json();

    if (!response.ok) {
      messageEl.textContent = data.error || "Erreur de chargement.";
      messageEl.className = "message error";
      return;
    }

    dateEl.textContent = data.date;
    rowsEl.innerHTML = "";

    if (data.totals.length === 0) {
      rowsEl.innerHTML = '<tr><td colspan="2">Aucune visite enregistrée ce jour-là.</td></tr>';
    } else {
      data.totals.forEach((row) => {
        const tr = document.createElement("tr");
        const name = document.createElement("td");
        const total = document.createElement("td");
        name.textContent = row.activity;
        total.textContent = row.total;
        tr.append(name, total);
        rowsEl.appendChild(tr);
      });
    }

    grandTotalEl.textContent = data.grandTotal;
    messageEl.textContent = "";
  } catch (err) {
    messageEl.textContent = "Impossible de joindre le serveur.";
    messageEl.className = "message error";
  }
}

dateInput.addEventListener("change", loadTotals);
loadTotals();
setInterval(loadTotals, 10000);