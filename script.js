
// =====================================
// MENU MOBILE
// =====================================

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

function closeMenu() {
    if (!menuButton || !navigation) return;

    navigation.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Ouvrir le menu");
}

if (menuButton && navigation) {

    // Ouvrir et fermer le menu
    menuButton.addEventListener("click", () => {
        navigation.classList.toggle("active");

        const menuIsOpen = navigation.classList.contains("active");

        menuButton.setAttribute("aria-expanded", menuIsOpen);
        menuButton.setAttribute(
            "aria-label",
            menuIsOpen ? "Fermer le menu" : "Ouvrir le menu"
        );
    });

    // Fermer après avoir cliqué sur un lien
    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    // Fermer avec la touche Échap
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    // Fermer en cliquant à l'extérieur
    document.addEventListener("click", event => {
        if (
            navigation.classList.contains("active") &&
            !navigation.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {
            closeMenu();
        }
    });

    // Fermer si on repasse sur un grand écran
    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            closeMenu();
        }
    });
}


// =====================================
// RECHERCHE ET FILTRES DES FORMATIONS
// =====================================

const searchInput = document.querySelector("#formation-search");
const filterButtons = document.querySelectorAll(".filter-btn");
const formationCards = document.querySelectorAll(".formation-card");
const noResult = document.querySelector("#no-result");

let selectedLevel = "all";

function filterFormations() {

    if (!searchInput) return;

    const searchValue = searchInput.value
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    let visibleCards = 0;

    formationCards.forEach(card => {

        const cardText = card.textContent
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        const cardLevel = card.dataset.level;

        const matchesSearch = cardText.includes(searchValue);

        const matchesLevel =
            selectedLevel === "all" ||
            cardLevel === selectedLevel;

        const isVisible = matchesSearch && matchesLevel;

        card.hidden = !isVisible;

        if (isVisible) {
            visibleCards++;
        }
    });

    // Afficher le message si aucun résultat
    if (noResult) {
        noResult.hidden = visibleCards !== 0;
    }
}


// Recherche en temps réel
if (searchInput) {
    searchInput.addEventListener("input", filterFormations);
}


// Gestion des boutons de niveau
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedLevel = button.dataset.level;

        filterButtons.forEach(filter => {
            filter.classList.remove("active");
            filter.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        filterFormations();
    });

});


// =====================================
// BOUTONS EN SAVOIR PLUS
// =====================================

const detailButtons = document.querySelectorAll(".details-btn");

detailButtons.forEach(button => {

    button.addEventListener("click", () => {

        const details = button.nextElementSibling;

        if (!details) return;

        const isOpen = button.getAttribute("aria-expanded") === "true";

        button.setAttribute("aria-expanded", !isOpen);

        details.hidden = isOpen;

        // Modifier le texte sans supprimer le symbole +
        const textNode = Array.from(button.childNodes)
            .find(node => node.nodeType === Node.TEXT_NODE);

        if (textNode) {
            textNode.textContent = isOpen
                ? "En savoir plus "
                : "Voir moins ";
        }

    });

});


// =====================================
// ANNÉE AUTOMATIQUE DU FOOTER
// =====================================

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// =====================================
// FORMULAIRE DE CONTACT
// =====================================

const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

if (contactForm) {

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const subject = document.querySelector("#subject").value.trim();
        const message = document.querySelector("#message").value.trim();

        if (!name || !email || !subject || !message) {
            if (formMessage) {
                formMessage.textContent = "Merci de remplir tous les champs.";
            }
            return;
        }

        const emailDestination = "laurent.amiens@csform.fr";

        const emailSubject = encodeURIComponent(subject);

        const emailBody = encodeURIComponent(
            "Nom : " + name +
            "\nE-mail : " + email +
            "\n\nMessage :\n" + message
        );

        const mailtoLink =
            "mailto:" + emailDestination +
            "?subject=" + emailSubject +
            "&body=" + emailBody;

        if (formMessage) {
            formMessage.textContent =
                "Votre logiciel de messagerie va s'ouvrir pour envoyer votre message.";
        }

        window.location.href = mailtoLink;

    });

}
