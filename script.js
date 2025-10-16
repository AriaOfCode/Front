// Simple hamburger toggle for mobile
function handleResize() {
  const menuToggle = document.getElementById("menu-toggle");
  const menuList = document.getElementById("menu-list");
  if (window.innerWidth <= 600) {
    menuToggle.style.display = "inline-block";
    menuList.style.display = "none";
  } else {
    menuToggle.style.display = "none";
    menuList.style.display = "flex";
  }
}
window.addEventListener("resize", handleResize);
window.addEventListener("DOMContentLoaded", handleResize);

document.getElementById("menu-toggle").addEventListener("click", function () {
  const menuList = document.getElementById("menu-list");
  menuList.style.display = menuList.style.display === "none" ? "block" : "none";
});

function showSection(sectionId) {
  handleResize();
  document.getElementById("confirmationMessage").style.display = "none"; // Mostra il messaggio
  // Nascondi tutte le sezioni
  const sections = document.querySelectorAll(".sectionControl");
  sections.forEach((section) => {
    section.classList.replace("sectionOn", "section");
    if (section.id === sectionId) {
      section.classList.replace("section", "sectionOn");
    }
  });

  // Mostra la sezione selezionata
  const selectedSection = document.getElementById(sectionId);
  if (selectedSection) {
    selectedSection.style.display = "flex;";
  }
}

const sections = document.querySelectorAll(".section");
sections.forEach((section) => {
  section.classList.add("sectionControl");
  if (section.id === "home-section") {
    console.log("home-section found");
    section.classList.replace("section", "sectionOn");
  }
});

function showMessage(event) {
  event.preventDefault(); // Previene l'invio del modulo
  document.getElementById("confirmationMessage").style.display = "block"; // Mostra il messaggio
  document.getElementById("contactForm").reset(); // Resetta il modulo
}

let projects = []; // Array per memorizzare i progetti

// Funzione per caricare i progetti dal file JSON
async function loadProjects() {
  const response = await fetch("projects.json");
  projects = await response.json(); // Memorizza i progetti nell'array
  displayProjects(projects); // Mostra tutti i progetti inizialmente
}

// Funzione per visualizzare i progetti
function displayProjects(projectsToDisplay) {
  const container = document.getElementById("projects-container");
  container.innerHTML = ""; // Pulisci il contenitore
  projectsToDisplay.forEach((project) => {
    const projectDiv = document.createElement("div");
    projectDiv.className = "project";
    projectDiv.innerHTML = `<div class="project-element">
                <h2>${project.name}</h2></div><div class="project-element">
                <img src="${project.image}" alt="${
      project.name
    }" onclick="openLightbox('${
      project.image
    }')"> <!-- Aggiungi l'immagine con evento onclick --></div><div class="project-element">
                <p>${project.description}</p></div><div class="project-element">
                <div class="tags">
                    ${project.tags
                      .map((tag) => `<span class="tag">${tag}</span>`)
                      .join("")}
                </div></div>
            `;
    container.appendChild(projectDiv);
  });
}

// Funzione per filtrare i progetti
function filterProjects() {
  const filterValue = document
    .getElementById("filterInput")
    .value.toLowerCase();
  const filteredProjects = projects.filter((project) => {
    return (
      project.name.toLowerCase().includes(filterValue) ||
      project.description.toLowerCase().includes(filterValue) ||
      project.tags.some((tag) => tag.toLowerCase().includes(filterValue))
    );
  });
  displayProjects(filteredProjects); // Mostra i progetti filtrati
}

// Funzione per aprire il lightbox
function openLightbox(imageSrc) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  lightboxImg.src = imageSrc; // Imposta l'immagine del lightbox
  lightbox.style.display = "flex"; // Mostra il lightbox
}

// Funzione per chiudere il lightbox
function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  lightbox.style.display = "none"; // Nascondi il lightbox
}

// Carica i progetti al caricamento della pagina
window.onload = loadProjects;


function erase() {  
  document.getElementById("confirmationMessage").style.display = "none"; // Mostra il messaggio
}