// cart-page.js - afisare coș pe pagina cart.html
document.addEventListener("DOMContentLoaded", () => {
  const tbody = document.querySelector("#tabel-cos tbody");
  const totalDiv = document.getElementById("total");
  const detaliiDiv = document.getElementById("costuri-detalii");

  // ✅ Reîncarcă coșul în tabel
  function loadCos() {
    const cos = JSON.parse(localStorage.getItem("cos")) || [];
    tbody.innerHTML = '';
    let subtotal = 0;

    if (cos.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;">Coșul este gol 🛒</td></tr>`;
      totalDiv.innerHTML = '';
      detaliiDiv.innerHTML = '';
      return;
    }

    cos.forEach(p => {
      const tr = document.createElement('tr');
      const sub = p.pret * p.cantitate;
      subtotal += sub;
      tr.innerHTML = `
        <td>${p.nume}</td>
        <td>${p.pret} RON</td>
        <td>
          <button class="minus" data-id="${p.id}">-</button>
          <span>${p.cantitate}</span>
          <button class="plus" data-id="${p.id}">+</button>
        </td>
        <td>${sub.toFixed(2)} RON</td>
        <td><button class="sterge" data-id="${p.id}">🗑️</button></td>
      `;
      tbody.appendChild(tr);
    });

    const calc = (typeof calculeazaTotalSiTVA === 'function')
      ? calculeazaTotalSiTVA(cos)
      : { subtotal: subtotal, tva: 0, transport: 0, total: subtotal };

    totalDiv.innerHTML = `<strong>Total de plată: ${calc.total.toFixed(2)} RON</strong>`;
    detaliiDiv.innerHTML = `Subtotal: ${calc.subtotal.toFixed(2)} RON — TVA: ${calc.tva.toFixed(2)} RON — Transport: ${calc.transport.toFixed(2)} RON`;
  }

  // ✅ Schimbă cantitatea (plus / minus)
  window.schimbaCantitate = function(id, delta) {
    let cos = JSON.parse(localStorage.getItem("cos")) || [];
    const produs = cos.find(p => p.id === id);
    if (produs) {
      produs.cantitate += delta;
      if (produs.cantitate <= 0) {
        cos = cos.filter(p => p.id !== id);
      }
      localStorage.setItem("cos", JSON.stringify(cos));
      loadCos();
    }
  };

  // ✅ Șterge produs din coș
  window.stergeDinCos = function(id) {
    let cos = JSON.parse(localStorage.getItem("cos")) || [];
    cos = cos.filter(p => p.id !== id);
    localStorage.setItem("cos", JSON.stringify(cos));
    loadCos();
  };

  // ✅ Golește coșul complet
  window.golesteCos = function() {
    if (confirm("Ești sigur că vrei să golești coșul?")) {
      localStorage.removeItem("cos");
      loadCos();
    }
  };

  // ✅ Finalizează comanda
  window.finalizeaza = function() {
    const cos = JSON.parse(localStorage.getItem("cos")) || [];
    if (cos.length === 0) {
      alert('Coșul este gol!');
      return;
    }
    alert('Comanda a fost trimisă (simulare). Mulțumim!');
    localStorage.removeItem('cos');
    loadCos();
    window.location.href = 'index.html';
  };

  window.inapoi = function() {
    window.location.href = 'index.html';
  };

  // ✅ Click direct pe butoanele +, - și 🗑️
  tbody.addEventListener("click", (e) => {
    if (e.target.classList.contains("plus")) {
      schimbaCantitate(parseInt(e.target.dataset.id), 1);
    } else if (e.target.classList.contains("minus")) {
      schimbaCantitate(parseInt(e.target.dataset.id), -1);
    } else if (e.target.classList.contains("sterge")) {
      stergeDinCos(parseInt(e.target.dataset.id));
    }
  });

  // ✅ Încarcă coșul la deschiderea paginii
  loadCos();
});
