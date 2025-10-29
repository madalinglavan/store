// ===============================
// UI.JS - Funcții pentru carduri produse, categorii, slider, produs aleatoriu și căutare
// ===============================

// ===============================
// CREEAZĂ CARD PRODUS INDIVIDUAL
// ===============================
function creeazaCardProdus(p) {
  const card = document.createElement("div");
  card.className = "produs-card";
  card.style.width = "220px";
  card.style.background = "#1c1c1c";
  card.style.border = "1px solid #333";
  card.style.borderRadius = "12px";
  card.style.padding = "10px";
  card.style.textAlign = "center";
  card.style.color = "#fff";
  card.style.transition = "0.3s";
  card.style.cursor = "pointer";

  card.onmouseover = () => (card.style.transform = "scale(1.03)");
  card.onmouseleave = () => (card.style.transform = "scale(1)");

  card.innerHTML = `
    <img src="${p.imagine}" alt="${p.nume}" 
      style="width:100%; height:160px; object-fit:cover; border-radius:8px; margin-bottom:10px;">
    <h3 style="font-size:1.1em; margin:8px 0;">${p.nume}</h3>
    <p style="color:#ccc; margin-bottom:8px;">${p.pret} RON</p>
    <div style="display:flex; justify-content:center; gap:10px;">
      <button onclick="adaugaInCos(${p.id})" 
        style="background:#ff4747; color:white; border:none; border-radius:6px; padding:6px 10px; cursor:pointer;">
        🛒 Coș
      </button>
      <button onclick="deschideDetalii(${p.id})" 
        style="background:#008cff; color:white; border:none; border-radius:6px; padding:6px 10px; cursor:pointer;">
         Detalii
      </button>
    </div>
  `;
  return card;
}

// ===============================
// AFIȘEAZĂ LISTA DE PRODUSE
// ===============================
function afiseazaProduseLista(lista) {
  const listaDOM = document.getElementById("produse");
  listaDOM.innerHTML = "";

  // Grupare pe categorii
  const grupare = {};
  lista.forEach(p => {
    if (!grupare[p.categorie]) grupare[p.categorie] = [];
    grupare[p.categorie].push(p);
  });

  // Parcurge categoriile și afișează produsele
  Object.keys(grupare).forEach(cat => {
    const titlu = document.createElement("h2");
    titlu.textContent = cat;
    titlu.style.width = "100%";
    titlu.style.marginTop = "16px";
    titlu.style.textTransform = "uppercase";
    titlu.style.borderBottom = "2px solid #444";
    titlu.style.paddingBottom = "5px";
    listaDOM.appendChild(titlu);

    const container = document.createElement("div");
    container.style.display = "flex";
    container.style.flexWrap = "wrap";
    container.style.gap = "20px";

    grupare[cat].forEach(p => container.appendChild(creeazaCardProdus(p)));
    listaDOM.appendChild(container);
  });
}

// ===============================
// NAVIGHEAZĂ LA PAGINA DE DETALII
// ===============================
function deschideDetalii(id) {
  window.location.href = `produs.html?id=${id}`;
}

// ===============================
// AFIȘEAZĂ CATEGORIILE
// ===============================
function afiseazaCategoriiUi() {
  const catDiv = document.getElementById("categorii");
  if (!catDiv) return;
  catDiv.innerHTML = '';

  // Buton Toate
  const btnAll = document.createElement("button");
  btnAll.textContent = "Toate";
  btnAll.onclick = () => filtreazaCategorie("Toate");
  catDiv.appendChild(btnAll);

  categorii.forEach(cat => {
    const b = document.createElement("button");
    b.textContent = cat;
    b.onclick = () => { filtreazaCategorie(cat); inchideMeniu(); };
    catDiv.appendChild(b);

    // În meniul mobil
    const li = document.createElement("li");
    li.textContent = cat;
    li.onclick = () => { filtreazaCategorie(cat); inchideMeniu(); };
    const menu = document.getElementById("categorii-menu");
    if(menu) menu.appendChild(li);
  });
}

// ===============================
// SLIDER OFERTE
// ===============================
function afiseazaSliderUi() {
  const container = document.getElementById("oferte-container");
  if (!container) return;
  container.innerHTML = '';
  oferte.forEach(o => {
    const div = document.createElement("div");
    div.className = "oferta";
    div.style.backgroundImage = `url(${o.imagine})`;
    div.innerHTML = `
      <div>
        <h2>${o.titlu}</h2>
        <p>${o.descriere || ''}</p>
        <button onclick="deschideDetalii(${o.idProdus})">Vezi oferta</button>
      </div>
    `;
    container.appendChild(div);
  });
}

// Navigare slider
let indexCurent = 0;
function afiseazaSlide(index) {
  const total = oferte.length;
  if(total === 0) return;
  if(index < 0) index = total - 1;
  if(index >= total) index = 0;
  indexCurent = index;
  const container = document.getElementById("oferte-container");
  if(container) container.style.transform = `translateX(-${indexCurent * 100}%)`;
}
function nextSlide(){ afiseazaSlide(indexCurent+1); }
function prevSlide(){ afiseazaSlide(indexCurent-1); }

// ===============================
// PRODUS ALEATORIU
// ===============================
function afiseazaProdusAleatoriu() {
  const div = document.getElementById("produs-aleatoriu");
  if (!div) return;
  const p = produse[Math.floor(Math.random()*produse.length)];
  div.innerHTML = `
    <img src="${p.imagine}" alt="${p.nume}">
    <h3>${p.nume}</h3>
    <p>${p.pret} RON</p>
    <div>
      <button onclick="adaugaInCos(${p.id})">Adaugă în coș</button>
      <button onclick="deschideDetalii(${p.id})">Detalii</button>
    </div>
  `;
}

// ===============================
// CĂUTARE LIVE
// ===============================
const searchInput = document.getElementById("search");
const suggestionsDiv = document.getElementById("search-suggestions");

function afiseazaSugestii(query) {
  if(!searchInput || !suggestionsDiv) return;

  const text = query.trim().toLowerCase();
  if (!text) {
    suggestionsDiv.style.display = "none";
    return;
  }

  const rezultate = produse.filter(p => p.nume.toLowerCase().includes(text));
  suggestionsDiv.innerHTML = '';

  if (rezultate.length === 0) {
    suggestionsDiv.innerHTML = `<p style="padding:10px; margin:0;">Nu s-au găsit produse</p>`;
  } else {
    rezultate.slice(0,10).forEach(p => {
      const div = document.createElement('div');
      div.style.padding = "10px";
      div.style.cursor = "pointer";
      div.style.borderBottom = "1px solid #333";
      div.style.transition = "background 0.2s";
      div.textContent = p.nume;

      div.onmouseenter = () => div.style.background = "#333";
      div.onmouseleave = () => div.style.background = "transparent";

      div.onclick = () => {
        searchInput.value = p.nume;
        cauta(); // funcția ta globală
        searchInput.value = "";
        suggestionsDiv.style.display = "none";
      };

      suggestionsDiv.appendChild(div);
    });
  }

  suggestionsDiv.style.display = "block";
}

if(searchInput){
  searchInput.addEventListener("input", e => afiseazaSugestii(e.target.value));
  searchInput.addEventListener("keydown", e => {
    if(e.key === "Enter") {
      cauta();
      searchInput.value = "";
      suggestionsDiv.style.display = "none";
    }
  });
}

const searchBtn = document.getElementById("search-btn");
if(searchBtn){
  searchBtn.addEventListener("click", ()=>{
    cauta();
    searchInput.value = "";
    suggestionsDiv.style.display = "none";
  });
}


