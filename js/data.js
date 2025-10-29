// data.js - Produse, oferte, categorii
const produse = [
  { id: 1, nume: "Vază Artistică Elegance", pret: 150, imagine: "https://cdn.pixabay.com/photo/2016/11/29/04/00/vase-1867610_640.jpg", categorie: "Articole Ornamentale", detalii: "Înălțime: 30cm, Material: Ceramică, Culoare: Alb cu detalii aurii" },
  { id: 2, nume: "Tablou Modern Deco", pret: 200, imagine: "https://cdn.pixabay.com/photo/2017/03/27/14/56/painting-2179006_640.jpg", categorie: "Articole Ornamentale", detalii: "Canvas premium, rama inclusa" },
  { id: 3, nume: "Lampa de Masă Lux", pret: 120, imagine: "https://cdn.pixabay.com/photo/2016/11/29/12/45/lamp-1866964_640.jpg", categorie: "Articole Ornamentale", detalii: "Bec LED inclus, design retro" },
  { id: 4, nume: "Căști Wireless Pro", pret: 300, imagine: "https://cdn.pixabay.com/photo/2017/05/08/13/15/headphones-2291745_640.jpg", categorie: "Articole Tehnologice", detalii: "ANC, 30h bateria" },
  { id: 5, nume: "Smartwatch NovaLab", pret: 450, imagine: "https://cdn.pixabay.com/photo/2015/09/05/22/46/apple-watch-925192_640.jpg", categorie: "Articole Tehnologice", detalii: "Măsurare puls, notificari" },
  { id: 6, nume: "Mini Drone Explorer", pret: 600, imagine: "https://cdn.pixabay.com/photo/2018/02/02/22/12/drone-3127202_640.jpg", categorie: "Articole Tehnologice", detalii: "Camera HD, stabilizare" },
  { id: 7, nume: "Hanorac NovaLab Premium", pret: 120, imagine: "https://cdn.pixabay.com/photo/2016/11/21/16/19/hoodie-1845715_640.jpg", categorie: "Articole Vestimentare", detalii: "Bumbac 100%, marimi S-XXL" },
  { id: 8, nume: "Tricou TechStyle Edition", pret: 80, imagine: "https://cdn.pixabay.com/photo/2016/03/27/19/37/t-shirt-1284661_640.jpg", categorie: "Articole Vestimentare", detalii: "Material respirabil, imprimeu digital" },
  { id: 9, nume: "Șapcă NovaLab Classic", pret: 60, imagine: "https://cdn.pixabay.com/photo/2014/04/03/10/32/baseball-cap-309010_640.png", categorie: "Articole Vestimentare", detalii: "Reglabila, broderie frontala" },
  { id: 10, nume: "Set Scule Multi-funcție", pret: 250, imagine: "https://cdn.pixabay.com/photo/2017/01/13/15/30/tools-1971117_640.jpg", categorie: "Articole Bricolaj", detalii: "Include 50 piese, geanta" },
  { id: 11, nume: "Trusă Surubelnite Deluxe", pret: 180, imagine: "https://cdn.pixabay.com/photo/2017/01/16/19/40/screwdriver-1989032_640.jpg", categorie: "Articole Bricolaj", detalii: "Varfuri magnetice, carcasa metal" },
  { id: 12, nume: "Lampa de Lucru LED", pret: 100, imagine: "https://cdn.pixabay.com/photo/2016/08/18/21/14/flashlight-1604351_640.jpg", categorie: "Articole Bricolaj", detalii: "Intensitate reglabila, clamp" },
];

const oferte = [
  { imagine: "img/promo-4.png", titlu: "Reduceri la Laptopuri", descriere: "Până la -30% la gama D-ink Pro!", link: "#", idProdus: 4 },
  { imagine: "img/promo-5.png", titlu: "Smartphone-uri noi", descriere: "Modele noi cu AI integrat — disponibile acum!", link: "#", idProdus: 5 },
  { imagine: "img/promo-6.png", titlu: "Super oferte TV 4K", descriere: "Prețuri speciale doar săptămâna aceasta!", link: "#", idProdus: 6 }
];

// Listează categorii unice
const categorii = [...new Set(produse.map(p => p.categorie))];
