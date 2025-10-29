// produs.js — afișează detaliile unui singur produs

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("produs-detalii");
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));

  const produs = produse.find(p => p.id === id);

  if (!produs) {
    container.innerHTML = `<p style="text-align:center; color:#f66;">Produsul nu a fost găsit.</p>`;
    return;
  }

  container.innerHTML = `
    <div class="produs-detaliu" style="display:flex; gap:30px; align-items:flex-start;">
      <img src="${produs.imagine}" alt="${produs.nume}" style="width:300px; border-radius:12px;">
      <div>
        <h1>${produs.nume}</h1>
        <p style="font-size:1.2em; margin:10px 0;"><strong>${produs.pret} RON</strong></p>
        <p>${produs.descriere}</p>
        <hr style="margin:15px 0; border-color:#444;">
        <h3>Specificații:</h3>
        <ul style="line-height:1.6;">
          <li>Categorie: ${produs.categorie}</li>
          <li>Cod produs: DINK-${produs.id.toString().padStart(3,'0')}</li>
          <li>Disponibilitate: În stoc</li>
          <li>Garanție: 24 luni</li>
        </ul>
        <button onclick="adaugaInCos(${produs.id})" style="margin-top:15px;">🛒 Adaugă în coș</button>
        <button onclick="inapoiLaMagazin()" style="margin-left:10px;">⬅️ Înapoi</button>
      </div>
    </div>
  `;
});

function inapoiLaMagazin() {
  window.location.href = "index.html";
}
