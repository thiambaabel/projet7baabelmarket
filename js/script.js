  
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Animation d'apparition au scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
});

document.querySelectorAll(".hero, .categories, .card").forEach(el => observer.observe(el));

// Animation des images dans le hero (diaporama)
const heroImages = document.querySelectorAll(".hero-image img");
let current = 0;

function changeHeroImage() {
  heroImages.forEach((img, i) => {
    img.style.opacity = (i === current) ? "1" : "0.3";
  });
  current = (current + 1) % heroImages.length;
}

setInterval(changeHeroImage, 3000); // change toutes les 3 secondes
changeHeroImage();

// Met à jour automatiquement l'année dans le footer
document.getElementById("year").textContent = new Date().getFullYear();


// js de la page tissu
// --- Sélection des boutons ---
const addToCartButtons = document.querySelectorAll('.add-cart');

// Création d’un élément de notification
const notification = document.createElement('div');
notification.className = 'cart-notification';
document.body.appendChild(notification);

// --- Fonction pour afficher une notification ---
function showNotification(message) {
  notification.textContent = message;
  notification.classList.add('show');
  setTimeout(() => notification.classList.remove('show'), 2500);
}

// --- Gestion des clics sur les boutons ---
addToCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    const name = button.dataset.name;
    const price = button.dataset.price;

    // Exemple de stockage du panier dans localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ name, price });
    localStorage.setItem('cart', JSON.stringify(cart));

    // Notification
    showNotification(`${name} ajouté au panier 🛒`);
  });
});
// --- Fin du script de la page tissu ---
// js de la page maroquinerie
// --- Sélection des boutons ---
const addToCartButtonsMaroquinerie = document.querySelectorAll('.add-cart-maroquinerie');   
// Création d’un élément de notification
const notificationMaroquinerie = document.createElement('div');
notificationMaroquinerie.className = 'cart-notification';
document.body.appendChild(notificationMaroquinerie);
// --- Fonction pour afficher une notification ---
function showNotificationMaroquinerie(message) {
  notificationMaroquinerie.textContent = message;
  notificationMaroquinerie.classList.add('show');
  setTimeout(() => notificationMaroquinerie.classList.remove('show'), 2500);
}   
// --- Gestion des clics sur les boutons ---
addToCartButtonsMaroquinerie.forEach(button => {
  button.addEventListener('click', () => {      
    const name = button.dataset.name;
    const price = button.dataset.price;         
    // Exemple de stockage du panier dans localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ name, price });
    localStorage.setItem('cart', JSON.stringify(cart));
    // Notification
    showNotificationMaroquinerie(`${name} ajouté au panier 🛒`) 
    }); 
});
// --- Fin du script de la page maroquinerie ---    
// js de la page galerie
// Sélection de toutes les images avec la classe 'lightbox-target'
const lightboxImages = document.querySelectorAll('.lightbox-target');   
// Ajout d'un écouteur d'événement à chaque image
lightboxImages.forEach(image => {
  image.addEventListener('click', () => {   
    // Création de l'overlay
    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
    overlay.style.display = 'flex';
    overlay.style.justifyContent = 'center';
    overlay.style.alignItems = 'center';
    overlay.style.zIndex = '1000';
    // Création de l'image agrandie
    const enlargedImg = document.createElement('img');
    enlargedImg.src = image.src;
    enlargedImg.style.maxWidth = '90%';
    enlargedImg.style.maxHeight = '90%';
    enlargedImg.style.boxShadow = '0 0 20px white';
    // Ajout de l'image à l'overlay
    overlay.appendChild(enlargedImg);
    // Ajout de l'overlay au corps du document
    document.body.appendChild(overlay);
    // Fermeture de l'overlay au clic
    overlay.addEventListener('click', () => {
      document.body.removeChild(overlay);
    });
    });
});
// --- Fin du script de la page galerie ---

// js de la page contact
// Sélection du formulaire
const form = document.getElementById('contactForm');

// Création du message de confirmation
const confirmation = document.createElement('div');
confirmation.className = 'confirmation-message';
confirmation.textContent = '✅ Message envoyé avec succès ! Nous vous répondrons bientôt.';
document.querySelector('.contact-page').appendChild(confirmation);

// Gestion de la soumission du formulaire
form.addEventListener('submit', (e) => {
  e.preventDefault(); // Empêche l'envoi réel du formulaire

  // Vérifie si les champs sont remplis
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    alert('⚠️ Merci de remplir tous les champs avant d’envoyer.');
    return;
  }

  // Simule l’envoi du message
  form.reset();

  // Affiche la confirmation
  confirmation.style.display = 'block';
  confirmation.style.opacity = '1';

  // Cache le message après 3 secondes
  setTimeout(() => {
    confirmation.style.display = 'none';
  }, 3000);
});



