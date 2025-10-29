// cart.js - gestiune coș (localStorage)
const TVA = 0.19;
const COST_TRANSPORT = 20;

function preiaCos() {
  return JSON.parse(localStorage.getItem("cos")) || [];
}

function salveazaCos(cos) {
  localStorage.setItem("cos", JSON.stringify(cos));
}

function adaugaInCos(id) {
  const cos = preiaCos();
  const produs = produse.find(p=>p.id===id);
  if(!produs) return;
  const existent = cos.find(item=>item.id===id);
  if(existent) existent.cantitate++;
  else cos.push({...produs, cantitate:1});
  salveazaCos(cos);
  actualizeazaCosUI();
  // feedback scurt
  alert(produs.nume + " a fost adăugat în coș");
}

function stergeDinCos(id) {
  let cos = preiaCos();
  cos = cos.filter(p=>p.id!==id);
  salveazaCos(cos);
  actualizeazaCosUI();
}

function schimbaCantitate(id, delta) {
  const cos = preiaCos();
  const prod = cos.find(p=>p.id===id);
  if(!prod) return;
  prod.cantitate += delta;
  if(prod.cantitate <= 0) {
    // confirmare stergere
    if(!confirm("Vrei să ștergi produsul din coș?")) { prod.cantitate = 1; salveazaCos(cos); return; }
    const nou = cos.filter(p=>p.id!==id);
    salveazaCos(nou);
  } else {
    salveazaCos(cos);
  }
  actualizeazaCosUI();
}

function golesteCos() {
  if(confirm("Sigur vrei să golești coșul?")) {
    localStorage.removeItem("cos");
    actualizeazaCosUI();
  }
}

function calculeazaTotalSiTVA(cos) {
  const subtotal = cos.reduce((s,p)=>s + p.pret * p.cantitate, 0);
  const tva = +(subtotal * TVA);
  const total = subtotal + tva + COST_TRANSPORT;
  return { subtotal, tva, transport: COST_TRANSPORT, total };
}

function actualizeazaCosUI() {
  const cos = preiaCos();
  const count = cos.reduce((s,p)=>s + p.cantitate, 0);
  const cartCountEl = document.getElementById("cart-count") || document.getElementById("cosCount") || document.getElementById("cart-count-header");
  if(cartCountEl) cartCountEl.textContent = count;
}
