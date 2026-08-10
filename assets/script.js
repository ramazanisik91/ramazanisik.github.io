const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const navAnchors = document.querySelectorAll(".nav-link");
const topBtn = document.getElementById("topBtn");

const sections = document.querySelectorAll("main section[id]");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const detailButtons = document.querySelectorAll(".detail-btn");

const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalTitle = document.getElementById("modalTitle");
const modalStatus = document.getElementById("modalStatus");
const modalDescription = document.getElementById("modalDescription");
const modalStack = document.getElementById("modalStack");

const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navAnchors.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY + 140;

  sections.forEach((section) => {
    const sectionStart = section.offsetTop;
    const sectionEnd = section.offsetTop + section.offsetHeight;

    if (scrollY >= sectionStart && scrollY < sectionEnd) {
      navAnchors.forEach((anchor) => {
        anchor.classList.remove("active");
      });

      const activeLink = document.querySelector(
        `.nav-link[href="#${section.id}"]`
      );

      if (activeLink) {
        activeLink.classList.add("active");
      }
    }
  });

  if (window.scrollY > 500) {
    topBtn.classList.add("show");
  } else {
    topBtn.classList.remove("show");
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.12,
  }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((filterButton) => {
      filterButton.classList.remove("active");
    });

    button.classList.add("active");

    const filter = button.dataset.filter;

    projectCards.forEach((card) => {
      const shouldShow =
        filter === "all" || card.dataset.category === filter;

      card.style.display = shouldShow ? "block" : "none";
    });
  });
});

detailButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const card = event.target.closest(".project-card");

    modalTitle.textContent = card.dataset.title;
    modalStatus.textContent = card.dataset.status;
    modalDescription.textContent = card.dataset.description;

    modalStack.innerHTML = "";

    card.dataset.stack.split(",").forEach((item) => {
      const tag = document.createElement("span");

      tag.className = "tag";
      tag.textContent = item.trim();

      modalStack.appendChild(tag);
    });

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    modalClose.focus();
  });
});

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

const counters = document.querySelectorAll("[data-count]");

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const element = entry.target;
      const target = Number(element.dataset.count);

      let current = 0;
      const step = Math.max(1, Math.ceil(target / 40));

      function updateCounter() {
        current += step;

        if (current >= target) {
          element.textContent = target;
          return;
        }

        element.textContent = current;
        requestAnimationFrame(updateCounter);
      }

      updateCounter();
      counterObserver.unobserve(element);
    });
  },
  {
    threshold: 0.4,
  }
);

counters.forEach((counter) => {
  counterObserver.observe(counter);
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formNote.textContent =
      "Bitte fülle Name, E-Mail und Nachricht vollständig aus.";

    formNote.style.color = "#fda4af";
    return;
  }

  formNote.textContent =
    "Eingaben sehen gut aus. Als Nächstes kann daraus ein echtes Kontaktformular gebaut werden.";

  formNote.style.color = "#86efac";
});
