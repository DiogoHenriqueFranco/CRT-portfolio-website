import { projects } from "./main.js";

const featuredDisplay = document.getElementById("featured");

const populateFeaturedProjs = () => {
  const featuredProjs = projects.filter((project) => project.featured === true);
  featuredDisplay.innerHTML = featuredProjs
    .map((project) => {
      return `
        <a href="/project_page.html?project-id=${project.page_id}" class="btn primary full flex">P${project.page_id} - ${project.title}  →</a>
        `;
    })
    .join("");
};

populateFeaturedProjs();
