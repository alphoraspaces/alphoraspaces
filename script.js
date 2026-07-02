const products = [
  {
    name: "Sofa modular Bruma",
    category: "sala",
    price: "$1,284.60",
    color: "#b8c6a8",
    summary: "Modulo amplio con tapizado jaspeado y base baja.",
    description:
      "Una pieza central para salas flexibles. Funciona en L, lineal o separado por modulos para recibir visitas sin recargar el espacio.",
  },
  {
    name: "Mesa auxiliar Nilo",
    category: "sala",
    price: "$94.20",
    color: "#d5a24a",
    summary: "Superficie compacta en madera clara y borde redondeado.",
    description:
      "Ligera y facil de mover, ideal junto a un sofa, butaca o cama. Su acabado calido combina con fibras naturales y textiles neutros.",
  },
  {
    name: "Silla ejecutiva Lira",
    category: "oficina",
    price: "$228.35",
    color: "#8aa0a4",
    summary: "Soporte ergonomico con silueta limpia para home office.",
    description:
      "Pensada para jornadas largas sin perder presencia visual. Incluye respaldo respirable, asiento firme y ajuste de altura.",
  },
  {
    name: "Escritorio Madero",
    category: "oficina",
    price: "$412.80",
    color: "#9b745f",
    summary: "Cubierta generosa con almacenaje lateral discreto.",
    description:
      "Un escritorio robusto para trabajo diario, con espacio para monitor, lampara y documentos sin ocupar toda la habitacion.",
  },
  {
    name: "Mesa comedor Canto",
    category: "comedor",
    price: "$736.45",
    color: "#566b4a",
    summary: "Mesa de seis puestos con veta marcada y patas solidas.",
    description:
      "Diseñada para comidas familiares y reuniones largas. La proporcion rectangular facilita ubicarla en espacios abiertos.",
  },
  {
    name: "Set sillas Vera",
    category: "comedor",
    price: "$348.90",
    color: "#c8a987",
    summary: "Cuatro sillas tapizadas con estructura de madera.",
    description:
      "Asientos comodos, faciles de combinar y suficientemente ligeros para moverlos entre comedor, estudio o recibidor.",
  },
  {
    name: "Lampara arco Solis",
    category: "decoracion",
    price: "$186.75",
    color: "#e0b874",
    summary: "Luz ambiental con arco metalico y pantalla textil.",
    description:
      "Aporta altura y calidez sin instalar puntos electricos nuevos. Queda bien sobre sofales, mesas auxiliares o rincones de lectura.",
  },
  {
    name: "Jarron terracota Alba",
    category: "decoracion",
    price: "$38.74",
    color: "#b55f42",
    summary: "Pieza artesanal para ramas secas, flores o repisa.",
    description:
      "Su tono mineral agrega contraste sin saturar. Es una pieza pequeña con suficiente caracter para cerrar una composicion.",
  },
];

const productGrid = document.querySelector("#productGrid");
const filterButtons = document.querySelectorAll(".filter-button");
const quickView = document.querySelector("#quickView");
const quickTitle = document.querySelector("#quickTitle");
const quickCategory = document.querySelector("#quickCategory");
const quickDescription = document.querySelector("#quickDescription");
const quickPrice = document.querySelector("#quickPrice");
const quickImage = document.querySelector("#quickImage");
const closeButton = document.querySelector(".close-button");
const contactForm = document.querySelector(".contact-form");
const formNote = document.querySelector(".form-note");

function formatCategory(category) {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

function renderProducts(filter = "todo") {
  const visibleProducts =
    filter === "todo" ? products : products.filter((product) => product.category === filter);

  productGrid.innerHTML = visibleProducts
    .map(
      (product, index) => `
        <article class="product-card" tabindex="0" role="button" data-index="${products.indexOf(product)}">
          <div class="product-image" style="--tile-bg: ${product.color}"></div>
          <span class="product-category">${formatCategory(product.category)}</span>
          <div class="product-meta">
            <div>
              <h3>${product.name}</h3>
              <p>${product.summary}</p>
            </div>
            <span class="product-price">${product.price}</span>
          </div>
        </article>
      `,
    )
    .join("");
}

function openQuickView(product) {
  quickTitle.textContent = product.name;
  quickCategory.textContent = formatCategory(product.category);
  quickDescription.textContent = product.description;
  quickPrice.textContent = product.price;
  quickImage.style.setProperty("--tile-bg", product.color);
  quickView.hidden = false;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

productGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".product-card");
  if (card) openQuickView(products[Number(card.dataset.index)]);
});

productGrid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".product-card");
  if (card) {
    event.preventDefault();
    openQuickView(products[Number(card.dataset.index)]);
  }
});

closeButton.addEventListener("click", () => {
  quickView.hidden = true;
});

quickView.addEventListener("click", (event) => {
  if (event.target === quickView) quickView.hidden = true;
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") quickView.hidden = true;
});

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formNote.textContent = "Enviando solicitud...";

  try {
    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(contactForm)).toString(),
    });

    if (!response.ok) throw new Error("No se pudo enviar");

    contactForm.reset();
    formNote.textContent = "Solicitud enviada. Te responderemos pronto.";
  } catch (error) {
    formNote.textContent = "No se pudo enviar ahora. Intenta nuevamente en unos minutos.";
  }
});

renderProducts();
