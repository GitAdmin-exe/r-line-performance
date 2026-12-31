// R Line Performance — catalogue interactions
// Replace the placeholder number below with your WhatsApp number in international format.
// Kenya example: 2547XXXXXXXX (no +, spaces or leading zero).
const WHATSAPP_NUMBER = "254713100010";

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const filters = document.querySelectorAll(".filter");
const searchInput = document.getElementById("product-search");
const productCards = document.querySelectorAll(".product-card");
let activeFilter = "all";

function filterProducts() {
  const term = searchInput.value.trim().toLowerCase();
  productCards.forEach(card => {
    const categoryMatch = activeFilter === "all" || card.dataset.category === activeFilter;
    const searchMatch = card.dataset.name.includes(term);
    card.hidden = !(categoryMatch && searchMatch);
  });
}

filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    filterProducts();
  });
});
searchInput.addEventListener("input", filterProducts);

function whatsappLink(message) {
  const number = WHATSAPP_NUMBER.replace(/\D/g, "");
  if (!number || number.includes("XXXXXXXX")) {
    alert("Please add your WhatsApp number in script.js before publishing the website.");
    return null;
  }
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll(".enquire").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;
    const url = whatsappLink(`Hello R Line Performance, I would like to enquire about: ${product}. Please confirm availability, vehicle fitment and the price in KES.`);
    if (url) window.open(url, "_blank", "noopener");
  });
});

document.getElementById("main-whatsapp").addEventListener("click", event => {
  event.preventDefault();
  const url = whatsappLink("Hello R Line Performance, I would like to enquire about aftermarket parts for my vehicle.");
  if (url) window.open(url, "_blank", "noopener");
});

document.getElementById("year").textContent = new Date().getFullYear();
