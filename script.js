const revealItems = document.querySelectorAll(".reveal");
const navLinks = document.querySelectorAll(".quick-nav a");
const notes = document.querySelectorAll(".note");
const toast = document.querySelector(".toast");
const copyButton = document.querySelector("[data-copy-link]");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);

document.querySelectorAll("section[id]").forEach((section) => sectionObserver.observe(section));

notes.forEach((note) => {
  note.addEventListener("click", () => {
    notes.forEach((item) => item.classList.remove("is-active"));
    note.classList.add("is-active");
  });
});

copyButton.addEventListener("click", async () => {
  const url = window.location.href;

  try {
    await navigator.clipboard.writeText(url);
  } catch {
    const input = document.createElement("input");
    input.value = url;
    document.body.append(input);
    input.select();
    document.execCommand("copy");
    input.remove();
  }

  toast.classList.add("is-visible");
  window.setTimeout(() => toast.classList.remove("is-visible"), 1800);
});
