const theme = document.getElementById("theme");

if (theme) {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    theme.textContent = "☀";
  } else {
    theme.textContent = "☾";
  }

  theme.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    theme.textContent = isDark ? "☀" : "☾";

    localStorage.setItem(
      "theme",
      isDark ? "dark" : "light"
    );
  });
}


mb

const menu = document.getElementById("menu");
const links = document.getElementById("links");

if (menu && links) {
  menu.addEventListener("click", function () {
    const isOpen = links.classList.toggle("show");

    menu.textContent = isOpen ? "✕" : "☰";

    menu.setAttribute("aria-expanded", String(isOpen));

    menu.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  const navLinks = links.querySelectorAll("a");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      links.classList.remove("show");

      menu.textContent = "☰";
      menu.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-label", "Open navigation");
    });
  });
}


fbf

const feedback = document.getElementById("feedback");
const note = document.getElementById("form-note");

if (feedback && note) {
  feedback.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name");
    const userName = name.value.trim();

    note.textContent = userName
      ? `Thanks for your message, ${userName}!`
      : "Thanks for your message!";

    feedback.reset();
  });
}
