// ======================================
// CONFIGURAÇÕES DA NUVEM DE ALGODÃO
// ======================================

// Troque pelo número real: código do país + DDD + número.
// Exemplo: 5511999999999 (sem espaços, +, parênteses ou traços)
const whatsappNumber = "5512997606835";

const products = [
    { id: 1, name: "Caderno Céu de Algodão", category: "cadernos", categoryName: "Cadernos", price: 34.90, emoji: "📔", color: "#f9dce9", tag: "Mais amado", description: "Para guardar ideias, planos e sonhos." },
    { id: 2, name: "Caderno Arco-íris", category: "cadernos", categoryName: "Cadernos", price: 29.90, emoji: "📒", color: "#dceefa", tag: "Coloridinho", description: "Um toque de cor para seus estudos." },
    { id: 3, name: "Kit Canetas Candy", category: "escrita", categoryName: "Escrita", price: 18.90, emoji: "🖊️", color: "#f3e4fa", tag: "Queridinho", description: "Cores suaves para escrever com carinho." },
    { id: 4, name: "Marca-textos Pastel", category: "escrita", categoryName: "Escrita", price: 22.90, emoji: "🖍️", color: "#fff0c9", tag: "", description: "Destaque suas anotações com delicadeza." },
    { id: 5, name: "Planner Meu Dia", category: "organizacao", categoryName: "Organização", price: 39.90, emoji: "🗓️", color: "#dff2e8", tag: "Organize-se", description: "Planeje sua semana de um jeito leve." },
    { id: 6, name: "Bloco de Anotações", category: "organizacao", categoryName: "Organização", price: 14.90, emoji: "📝", color: "#fbe2e9", tag: "", description: "Ideias importantes merecem um cantinho." },
    { id: 7, name: "Cartela de Adesivos", category: "presentes", categoryName: "Presentes", price: 9.90, emoji: "🌈", color: "#e5e0fa", tag: "Mimo fofo", description: "Para personalizar cadernos e presentear." },
    { id: 8, name: "Kit Presente Criativo", category: "presentes", categoryName: "Presentes", price: 49.90, emoji: "🎁", color: "#f9e4d7", tag: "Para surpreender", description: "Uma combinação especial cheia de carinho." }
];

const productGrid = document.getElementById("product-grid");

function formatPrice(price) {
    return price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function createWhatsAppLink(message) {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function renderProducts(filter = "todos") {
    const visibleProducts = filter === "todos"
        ? products
        : products.filter(product => product.category === filter);

    productGrid.innerHTML = visibleProducts.map(product => `
        <article class="product-card">
            <div class="product-visual" style="background:${product.color}">
                ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
                <span class="product-emoji" aria-hidden="true">${product.emoji}</span>
            </div>
            <div class="product-info">
                <span class="product-category">${product.categoryName}</span>
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-bottom">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <button class="buy-button" data-product="${product.id}">Quero esse ♡</button>
                </div>
            </div>
        </article>
    `).join("");
}

document.getElementById("filters").addEventListener("click", event => {
    const button = event.target.closest(".filter");
    if (!button) return;

    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter);
});

productGrid.addEventListener("click", event => {
    const button = event.target.closest(".buy-button");
    if (!button) return;

    const product = products.find(item => item.id === Number(button.dataset.product));
    if (!product) return;

    const message = `Olá! Tenho interesse no produto ${product.name} (${formatPrice(product.price)}). Pode me passar mais informações?`;
    window.open(createWhatsAppLink(message), "_blank", "noopener,noreferrer");
});

// Links gerais do WhatsApp
const generalMessage = "Olá! Conheci a Nuvem de Algodão e gostaria de mais informações sobre os produtos.";
document.getElementById("contact-whatsapp").href = createWhatsAppLink(generalMessage);
document.getElementById("floating-whatsapp").href = createWhatsAppLink(generalMessage);

// Menu para celular
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    menuToggle.textContent = isOpen ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
        menuToggle.textContent = "☰";
    });
});

document.getElementById("year").textContent = new Date().getFullYear();

renderProducts();
