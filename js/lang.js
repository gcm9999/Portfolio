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
        bio: "[DESCRIPCIÓ PERSONAL - Escriu aquí la teva presentació: interessos, especialització, objectius professionals, etc.]",
        contact: "Contacte",
        education_title: "Formació",
        degree: "Grau en Enginyeria Informàtica",
        hs: "Batxillerat",
        exp_title: "Experiència",
        exp_desc: "Muntatge d'estructures inflables i supervisió responsable de grups infantils. Desenvolupament de soft-skills, resolució de problemes sota pressió i treball en equip.",
        skills_title: "Stack Tecnològic",
        prog_lang: "Programació",
        design_tools: "Disseny 3D i Eines"
    },
    es: {
        role: "Estudiante de Ingeniería Informática",
        bio: "[DESCRIPCIÓN PERSONAL - Escribe aquí tu presentación: intereses, especialización, objetivos profesionales, etc.]",
        contact: "Contacto",
        education_title: "Formación",
        degree: "Grado en Ingeniería Informática",
        hs: "Bachillerato",
        exp_title: "Experiencia",
        exp_desc: "Montaje de estructuras inflables y supervisión responsable de grupos infantiles. Desarrollo de soft-skills, resolución de problemas bajo presión y trabajo en equipo.",
        skills_title: "Stack Tecnológico",
        prog_lang: "Programación",
        design_tools: "Diseño 3D y Herramientas"
    },
    en: {
        role: "Computer Engineering Student",
        bio: "[PERSONAL DESCRIPTION - Write your introduction here: interests, specialization, professional goals, etc.]",
        contact: "Contact",
        education_title: "Education",
        degree: "B.S. Computer Engineering",
        hs: "High School Diploma",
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
