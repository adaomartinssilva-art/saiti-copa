// ==========================================================================
/* BANCO DE DADOS DINÂMICO (CONTEÚDO DA PÁGINA) */
// ==========================================================================

const historicos = [
    { titulo: "Uruguai 1930", desc: "A primeira Copa do Mundo da história. O Uruguai sagrou-se campeão em casa derrotando a Argentina." },
    { titulo: "Suécia 1958", desc: "O nascimento do Rei Pelé para o mundo. O Brasil conquista sua primeira estrela com apenas 17 anos do camisa 10." },
    { titulo: "México 1970", desc: "O ápice do futebol arte. O Brasil conquista o Tri com uma das maiores seleções de todos os tempos." },
    { titulo: "África do Sul 2010", desc: "A primeira Copa no continente africano, marcada pelo som das vuvuzelas e o tiki-taka campeão da Espanha." }
];

const campeoes = [
    { pais: "Brasil", titulos: "5 Títulos", anos: "1958, 1962, 1970, 1994, 2002" },
    { pais: "Alemanha", titulos: "4 Títulos", anos: "1954, 1974, 1990, 2014" },
    { pais: "Itália", titulos: "4 Títulos", anos: "1934, 1938, 1982, 2006" },
    { pais: "Argentina", titulos: "3 Títulos", anos: "1978, 1986, 2022" },
    { pais: "França", titulos: "2 Títulos", anos: "1998, 2018" },
    { pais: "Uruguai", titulos: "2 Títulos", anos: "1930, 1950" }
];

const curiosidades = [
    { q: "Qual o maior artilheiro das Copas?", a: "Miroslav Klose, da Alemanha, com 16 gols marcados em quatro edições (2002 a 2014)." },
    { q: "Qual país participou de todas as edições?", a: "O Brasil é a única seleção que disputou todas as edições da Copa do Mundo de futebol." },
    { q: "De quanto em quanto tempo ocorre a Copa?", a: "A Copa do Mundo é organizada pela FIFA a cada quatro anos." }
];

// ==========================================================================
/* RENDERIZAÇÃO DINÂMICA DE COMPONENTES */
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    renderCarousel();
    renderGridCampeoes();
    renderAccordion();
    initAccessibility();
    initCarouselControls();
    initAccordionEvents();
    initScrollReveal();
});

// 1. Renderizar Carrossel
function renderCarousel() {
    const container = document.getElementById("carousel-container");
    container.innerHTML = historicos.map((item, index) => `
        <div class="carousel-item" role="group" aria-roledescription="slide" aria-label="${index + 1} de ${historicos.length}">
            <h3>${item.titulo}</h3>
            <p>${item.desc}</p>
        </div>
    `).join('');
}

// 2. Renderizar Grid de Campeões
function renderGridCampeoes() {
    const container = document.getElementById("grid-campeoes-container");
    container.innerHTML = campeoes.map(c => `
        <article class="card-campeao">
            <h3>${c.pais}</h3>
            <p><strong>${c.titulos}</strong></p>
            <p style="font-size: 0.9rem; opacity: 0.8;">Anos: ${c.anos}</p>
        </article>
    `).join('');
}

// 3. Renderizar Acordeão (Expandables)
function renderAccordion() {
    const container = document.getElementById("accordion-container");
    container.innerHTML = curiosidades.map((c, index) => `
        <div class="accordion-item">
            <button class="accordion-trigger" aria-expanded="false" aria-controls="panel-${index}">
                ${c.q}
                <span class="icon" aria-hidden="true">+</span>
            </button>
            <div id="panel-${index}" class="accordion-panel" role="region">
                <p>${c.a}</p>
            </div>
        </div>
    `).join('');
}

// ==========================================================================
/* CAMADA DE INTELIGÊNCIA & ACESSIBILIDADE */
// ==========================================================================

// Controles de Acessibilidade (Contraste e Fonte)
function initAccessibility() {
    const btnContrast = document.getElementById("btn-contrast");
    const btnFontInc = document.getElementById("btn-font-increase");
    const btnFontDec = document.getElementById("btn-font-decrease");
    
    let currentFontSize = 100; // porcentagem

    btnContrast.addEventListener("click", () => {
        document.body.classList.toggle("high-contrast");
    });

    btnFontInc.addEventListener("click", () => {
        if(currentFontSize < 140) {
            currentFontSize += 10;
            document.documentElement.style.setProperty('--font-base', `${currentFontSize / 100}rem`);
        }
    });

    btnFontDec.addEventListener("click", () => {
        if(currentFontSize > 80) {
            currentFontSize -= 10;
            document.documentElement.style.setProperty('--font-base', `${currentFontSize / 100}rem`);
        }
    });
}

// Lógica de Funcionamento do Carrossel
function initCarouselControls() {
    const container = document.getElementById("carousel-container");
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    let index = 0;

    function updateCarousel() {
        container.style.transform = `translateX(${-index * 100}%)`;
    }

    nextBtn.addEventListener("click", () => {
        index = (index + 1) < historicos.length ? index + 1 : 0;
        updateCarousel();
    });

    prevBtn.addEventListener("click", () => {
        index = (index - 1) >= 0 ? index - 1 : historicos.length - 1;
        updateCarousel();
    });
}

// Lógica do Acordeão (Acessível)
function initAccordionEvents() {
    const triggers = document.querySelectorAll(".accordion-trigger");

    triggers.forEach(trigger => {
        trigger.addEventListener("click", () => {
            const expanded = trigger.getAttribute("aria-expanded") === "true";
            const panel = trigger.nextElementSibling;
            const icon = trigger.querySelector(".icon");

            // Fecha todos os painéis abertos (Opcional, bom para UX)
            document.querySelectorAll(".accordion-trigger").forEach(t => {
                t.setAttribute("aria-expanded", "false");
                t.nextElementSibling.style.maxHeight = null;
                t.querySelector(".icon").textContent = "+";
            });

            if (!expanded) {
                trigger.setAttribute("aria-expanded", "true");
                panel.style.maxHeight = panel.scrollHeight + "px";
                icon.textContent = "-";
            }
        });
    });
}

// Lógica de Animação (Scroll Reveal com Intersection Observer)
function initScrollReveal() {
    const sections = document.querySelectorAll(".scroll-reveal");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => observer.observe(section));
}