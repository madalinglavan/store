// data.js - Produse, oferte, categorii
const produse = [
 { 
    id: 1, 
    nume: "Vază Artistică Elegance", 
    pret: 150, 
    imagine: "img/vaza1.jpg", // imagine principală
    imagini: [
      "img/tabloumodern1.jpeg",
      "img/tricou1.webp",
      "img/drona1.webp"
    ],
    categorie: "Articole Ornamentale", 
    detalii: "Înălțime: 30cm, Material: Ceramică, Culoare: Alb cu detalii aurii" 
  },
  { id: 2, nume: "Tablou Modern Deco", pret: 200, imagine: "img/tabloumodern1.jpeg", categorie: "Articole Ornamentale", detalii: "Canvas premium, rama inclusa" },
  { id: 3, nume: "Lampa de Masă Lux", pret: 120, imagine: "img/lampademasa1.webp", categorie: "Articole Ornamentale", detalii: "Bec LED inclus, design retro" },
  { id: 4, nume: "Căști Wireless Pro", pret: 300, imagine: "img/casti1.jpeg", categorie: "Articole Tehnologice", detalii: "ANC, 30h bateria" },
  { id: 5, nume: "Smartwatch NovaLab", pret: 450, imagine: "img/smartwatch1.webp", categorie: "Articole Tehnologice", detalii: "Măsurare puls, notificari" },
  { id: 6, nume: "Mini Drone Explorer", pret: 600, imagine: "img/drona1.webp", categorie: "Articole Tehnologice", detalii: "Camera HD, stabilizare" },
  { id: 7, nume: "Hanorac NovaLab Premium", pret: 120, imagine: "img/hanorac1.jpeg", categorie: "Articole Vestimentare", detalii: "Bumbac 100%, marimi S-XXL" },
  { id: 8, nume: "Tricou TechStyle Edition", pret: 80, imagine: "img/tricou1.webp", categorie: "Articole Vestimentare", detalii: "Material respirabil, imprimeu digital" },
  { id: 9, nume: "Șapcă NovaLab Classic", pret: 60, imagine: "img/sapca1.jpeg", categorie: "Articole Vestimentare", detalii: "Reglabila, broderie frontala" },
  { id: 10, nume: "Set Scule Multi-funcție", pret: 250, imagine: "img/scule1.webp", categorie: "Articole Bricolaj", detalii: "Include 50 piese, geanta" },
  { id: 11, nume: "Trusă Surubelnite Deluxe", pret: 180, imagine: "img/surubelnite1.webp", categorie: "Articole Bricolaj", detalii: "Varfuri magnetice, carcasa metal" },
  { id: 12, nume: "Lampa de Lucru LED", pret: 100, imagine: "img/lampadelucru1.webp", categorie: "Articole Bricolaj", detalii: "Intensitate reglabila, clamp" },
];

const oferte = [
  { imagine: "img/promo-4.png", titlu: "Reduceri la Laptopuri", descriere: "Până la -30% la gama D-ink Pro!", link: "#", idProdus: 4 },
  { imagine: "img/promo-5.png", titlu: "Smartphone-uri noi", descriere: "Modele noi cu AI integrat — disponibile acum!", link: "#", idProdus: 5 },
  { imagine: "img/promo-6.png", titlu: "Super oferte TV 4K", descriere: "Prețuri speciale doar săptămâna aceasta!", link: "#", idProdus: 6 }
];

// Listează categorii unice
const categorii = [...new Set(produse.map(p => p.categorie))];
