const menuButton = document.querySelector(".menu-button");

menuButton?.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  menuButton.setAttribute("aria-label", expanded ? "Open menu" : "Close menu");
  document.querySelector(".topbar")?.classList.toggle("menu-open", !expanded);
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.classList.remove("active");
  if (link.pathname === window.location.pathname ||
      (window.location.pathname.endsWith("/") && link.pathname.endsWith("/index.html"))) {
    link.classList.add("active");
  }
});

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const projects = {
  vertex: {
    title: "Vertex",
    category: "Branding · Website",
    image: "laptop",
    intro: "A confident digital presence for a team building what comes next."
  },
  lumiere: {
    title: "Lumiere",
    category: "Brand identity",
    image: "product",
    intro: "A calm, considered identity for a modern skincare brand."
  },
  finture: {
    title: "Finture",
    category: "Web app design",
    image: "phone",
    intro: "A clearer digital experience for people planning their financial future."
  },
  aurora: {
    title: "Aurora Homes",
    category: "Website development",
    image: "house",
    intro: "A warm digital showcase for thoughtfully designed homes."
  },
  "noir-roast": {
    title: "Noir Roast",
    category: "Packaging design",
    image: "coffee",
    intro: "A distinctive packaging system for coffee made to be savoured."
  }
};

const project = projects[new URLSearchParams(window.location.search).get("project") ?? "vertex"];
const projectTitle = document.querySelector("#project-title");

if (project && projectTitle) {
  projectTitle.textContent = project.title;
  document.querySelector("#project-category").textContent = project.category;
  document.querySelector("#project-intro").textContent = project.intro;

  const projectImage = document.querySelector("#project-image");
  projectImage?.classList.remove("laptop", "product", "phone", "house", "coffee");
  projectImage?.classList.add(project.image);
}
