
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
    menuButton.addEventListener("click", () => {
        navigation.classList.toggle("active");

        const isOpen = navigation.classList.contains("active");

        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Fermer le menu" : "Ouvrir le menu"
        );
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", event => {
        if (
            navigation.classList.contains("active") &&
            !navigation.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) closeMenu();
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

function normalizeText(text) {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function filterFormations() {
    const searchValue = searchInput
        ? normalizeText(searchInput.value)
        : "";

    let visibleCards = 0;

    formationCards.forEach(card => {
        const cardText = normalizeText(card.textContent);
        const cardLevel = card.getAttribute("data-level");

        const matchesSearch = cardText.includes(searchValue);
        const matchesLevel =
            selectedLevel === "all" ||
            cardLevel === selectedLevel;

        const isVisible = matchesSearch && matchesLevel;

        card.hidden = !isVisible;

        if (isVisible) visibleCards++;
    });

    if (noResult) {
        noResult.hidden = visibleCards > 0;
    }
}

if (searchInput) {
    searchInput.addEventListener("input", filterFormations);
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedLevel = button.getAttribute("data-level") || "all";

        filterButtons.forEach(filter => {
            filter.classList.remove("active");
            filter.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        filterFormations();
    });
});

// Afficher les formations au chargement
filterFormations();


// =====================================
// BOUTONS EN SAVOIR PLUS
// =====================================

document.querySelectorAll(".details-btn").forEach(button => {
    button.addEventListener("click", () => {
        const details = button.nextElementSibling;

        if (!details) return;

        const isOpen = button.getAttribute("aria-expanded") === "true";

        button.setAttribute("aria-expanded", String(!isOpen));
        details.hidden = isOpen;

        const textNode = Array.from(button.childNodes).find(
            node => node.nodeType === Node.TEXT_NODE
        );

        if (textNode) {
            textNode.textContent = isOpen
                ? "En savoir plus "
                : "Voir moins ";
        }
    });
});


// =====================================
// ANNÉE DU FOOTER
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

        if (formMessage) {
            formMessage.textContent =
                "Votre logiciel de messagerie va s'ouvrir pour envoyer votre message.";
        }

        window.location.href =
            "mailto:" + emailDestination +
            "?subject=" + emailSubject +
            "&body=" + emailBody;
    });
}
