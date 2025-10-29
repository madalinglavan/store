// main.js - initializare si evenimente globale
document.addEventListener("DOMContentLoaded", () => {
  afiseazaCategoriiUi();
  afiseazaSliderUi();
  afiseazaProduseLista(produse);
  afiseazaProdusAleatoriu();
  actualizeazaCosUI();

  // evenimente slider
  document.getElementById("next").addEventListener("click", () => { nextSlide(); });
  document.getElementById("prev").addEventListener("click", () => { prevSlide(); });

  // autoplay slider
  setInterval(() => { nextSlide(); }, 5000);

  // schimbare produs aleatoriu la interval
  setInterval(() => { afiseazaProdusAleatoriu(); }, 4000);

  // mobile menu
  document.getElementById("menu-toggle").addEventListener("click", () => {
    const m = document.getElementById("mobile-menu");
    m.style.display = "block";
    m.setAttribute('aria-hidden','false');
  });


  // prev/next initial
  afiseazaSlide(0);
});

// inchidere meniu mobil
function inchideMeniu(){ const m=document.getElementById("mobile-menu"); m.style.display='none'; m.setAttribute('aria-hidden','true'); }

// cautare si istoric
function cauta(){
  const input = document.getElementById("search");
  const q = input.value.trim().toLowerCase();
  const lista = document.getElementById("produse");
  if(!q){
    afiseazaProduseLista(produse);
    afiseazaIstoric();
    return;
  }
  // salveaza istoric
  let istor = JSON.parse(localStorage.getItem("istoricCautari")) || [];
  if(!istor.includes(q)) { istor.unshift(q); if(istor.length>10) istor.pop(); localStorage.setItem("istoricCautari", JSON.stringify(istor)); }

  const rezultate = produse.filter(p => p.nume.toLowerCase().includes(q));
  if(rezultate.length === 0){
    lista.innerHTML = `<p style="color:#fff; text-align:center; width:100%;">Nu s-au găsit produse pentru "${q}"</p>`;
    afiseazaIstoric();
    return;
  }
  afiseazaProduseLista(rezultate);
  afiseazaIstoric();
}

function afiseazaIstoric(){
  const istor = JSON.parse(localStorage.getItem("istoricCautari")) || [];
  const listaDOM = document.getElementById("produse");
  // afisam sub forma de butoane in partea de jos a listei
  const div = document.createElement("div");
  div.style.width='100%';
  div.style.marginTop='12px';
  div.innerHTML = '<h3>Istoric căutări</h3>';
  istor.forEach(s=>{
    const b = document.createElement('button');
    b.textContent = s;
    b.style.margin='6px';
    b.onclick = ()=> { document.getElementById('search').value = s; cauta(); };
    div.appendChild(b);
  });
  listaDOM.appendChild(div);
}

// filtrare categorie
function filtreazaCategorie(categorie){
  if(categorie === 'Toate') afiseazaProduseLista(produse);
  else afiseazaProduseLista(produse.filter(p=>p.categorie === categorie));
}

// afiseaza produs (folosit de slider)
function afiseazaProdus(id){
  const p = produse.find(x=>x.id===id);
  if(p) afiseazaProduseLista([p]);
}

document.addEventListener("DOMContentLoaded", () => {
  const cosBtn = document.getElementById("cart-btn");
  if (cosBtn) {
    cosBtn.addEventListener("click", () => {
      window.location.href = "cart.html";
    });
  }
});


// 🔄 Refresh la click pe logo
document.addEventListener("DOMContentLoaded", () => {
  const logo = document.getElementById("logo");
  if (logo) {
    logo.style.cursor = "pointer";
    logo.addEventListener("click", () => {
      window.location.reload(); // reîncarcă pagina
    });
  }
});



console.log(produse);
console.log(new URLSearchParams(window.location.search).get("id"));
