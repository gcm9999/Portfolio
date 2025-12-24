// Language Selector Module
// Handles language switching for CA / ES / EN

// State
let currentLang = 'ca';
let isDropdownOpen = false;

// DOM Elements
const dropdownBtn = document.getElementById('lang-dropdown-btn');
const dropdownMenu = document.getElementById('lang-dropdown-menu');
const dropdownArrow = document.getElementById('dropdown-arrow');
const currentLangText = document.getElementById('current-lang-text');

// Translation object with CA / ES / EN
const translations = {
    ca: {
        role: "Estudiant d'Enginyeria Informàtica",
        bio: "Sóc en Gabriel, estudiant d'Enginyeria Informàtica i apassionat per construir solucions tecnològiques robustes, clares i útils. Últimament m'he especialitzat en arquitectura backend, especialment amb Python, FastAPI i PostgreSQL, i gaudeixo dissenyant sistemes que combinen eficiència, mantenibilitat i una lògica de domini ben definida. Tot i això, també he estat treballant amb frontend, utilitzant Next.js, TailwindCSS, React i altres tecnologies. Tinc una mentalitat analítica i estructurada, i acostumo a abordar els problemes des de la seva arrel. M'agrada entendre com encaixen totes les capes d'un sistema —hardware, software i fluxos de comunicació— per oferir solucions coherents i ben fonamentades.",
        contact: "Contacte",
        education_title: "Formació",
        degree: "Grau en Enginyeria Informàtica",
        hs: "Batxillerat",
        exp_nakama_title: "Monitor - Casal Nakama",
        exp_nakama_desc: "Experiència com a monitor en un casal d'esports i lleure.",
        exp_title: "Experiència",
        exp_desc: "Muntatge d'estructures inflables i supervisió responsable de grups infantils. Desenvolupament de soft-skills, resolució de problemes sota pressió i treball en equip.",
        skills_title: "Stack Tecnològic",
        prog_lang: "Programació",
        design_tools: "Disseny 3D i Eines"
    },
    es: {
        role: "Estudiante de Ingeniería Informática",
        bio: "Soy Gabriel, estudiante de Ingeniería Informática y apasionado por construir soluciones tecnológicas que sean robustas, claras y útiles. Últimamente me he especializado en arquitectura backend, especialmente con Python, FastAPI y PostgreSQL, y disfruto diseñando sistemas que combinan eficiencia, mantenibilidad y una lógica de dominio bien definida. Aun así, también he trabajado con frontend, utilizando Next.js, TailwindCSS, React y otras tecnologías. Tengo una mentalidad analítica y estructurada, y suelo abordar los problemas desde su raíz. Me gusta entender cómo encajan todas las capas de un sistema —hardware, software y flujos de comunicación— para ofrecer soluciones coherentes y bien fundamentadas.",
        contact: "Contacto",
        education_title: "Formación",
        degree: "Grado en Ingeniería Informática",
        hs: "Bachillerato",
        exp_nakama_title: "Monitor - Casal Nakama",
        exp_nakama_desc: "Experiencia como monitor en un casal de deportes y ocio.",
        exp_title: "Experiencia",
        exp_desc: "Montaje de estructuras inflables y supervisión responsable de grupos infantiles. Desarrollo de soft-skills, resolución de problemas bajo presión y trabajo en equipo.",
        skills_title: "Stack Tecnológico",
        prog_lang: "Programación",
        design_tools: "Diseño 3D y Herramientas"
    },
    en: {
        role: "Computer Engineering Student",
        bio: "I'm Gabriel, a Computer Engineering student passionate about building technological solutions that are robust, clear, and genuinely useful. Lately, I've been specializing in backend architecture, particularly with Python, FastAPI, and PostgreSQL, and I enjoy designing systems that balance efficiency, maintainability, and well-defined domain logic. Even so, I've also been working on the frontend, using Next.js, TailwindCSS, React, and other technologies. I have an analytical and structured mindset, and I tend to approach problems by addressing their root cause. I enjoy understanding how all layers of a system fit together —hardware, software, and communication flows— to deliver coherent and well-grounded solutions.",
        contact: "Contact",
        education_title: "Education",
        degree: "B.S. Computer Engineering",
        hs: "High School Diploma",
        exp_nakama_title: "Counselor - Casal Nakama",
        exp_nakama_desc: "Experience as a counselor at a sports and recreational summer camp.",
        exp_title: "Experience",
        exp_desc: "Assembly of inflatable structures and responsible supervision of children's groups. Developed soft skills, problem-solving under pressure, and teamwork.",
        skills_title: "Tech Stack",
        prog_lang: "Programming",
        design_tools: "3D Design & Tools"
    }
};

// Toggle dropdown open/close
function toggleLanguageDropdown() {
    isDropdownOpen = !isDropdownOpen;
    updateDropdownUI();
}

// Close dropdown
function closeDropdown() {
    isDropdownOpen = false;
    updateDropdownUI();
}

// Update dropdown UI state
function updateDropdownUI() {
    if (isDropdownOpen) {
        dropdownMenu.classList.remove('opacity-0', 'scale-95', 'pointer-events-none');
        dropdownMenu.classList.add('opacity-100', 'scale-100');
        dropdownArrow.classList.add('rotate-180');
    } else {
        dropdownMenu.classList.add('opacity-0', 'scale-95', 'pointer-events-none');
        dropdownMenu.classList.remove('opacity-100', 'scale-100');
        dropdownArrow.classList.remove('rotate-180');
    }
}

// Select a language from dropdown
function selectLanguage(lang) {
    currentLang = lang;
    currentLangText.textContent = lang.toUpperCase();
    updateLanguage();
    closeDropdown();
}

// Update all translatable elements
function updateLanguage() {
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });
}

// Event Listeners
dropdownBtn.addEventListener('click', toggleLanguageDropdown);

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!dropdownBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
        closeDropdown();
    }
});

// Attach language selection to buttons
document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        selectLanguage(lang);
    });
});

// Initialize on page load
updateLanguage();

// Smooth fade-in on page load
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.getElementById('page-body').classList.remove('opacity-0');
        document.getElementById('page-body').classList.add('opacity-100');
    }, 150);
});
