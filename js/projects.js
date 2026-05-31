import { tags, projects } from "./main.js";

const tagDisplay = document.getElementById("project-tags");
const projectDisplay = document.getElementById("projects-container");

const populateTags = () => {
  const tagButtons = tags.map((tag) => {
    return `
      <button class="tag btn" 
      data-tag="${tag.tag}"
      style="background-color: var(--backgroundColor); color: ${tag.color}; border: 1.6px solid ${tag.color}">
          ${tag.tag}
      </button>
      `;
  });

  tagDisplay.innerHTML = tagButtons.join("");

  document.querySelectorAll(".tag").forEach((btn) => {
    btn.addEventListener("click", () => filterProjs(btn.dataset.tag));
  });
};

const populateProjs = (tag = "All") => {
  if (tag === "All") {
    const projectElements = projects.map((project) => {
      return `
            <a href="/project_page.html?projectId=${project.page_id}" class="btn primary full flex">
                <div class="project-card flex col">
                    <h5>${project.page_id}</h5>
                    <h3>${project.title}</h3>
                    <p>${project.client}</p>
                </div>
                <div class="project-video">
                    <video src="${project.video}" muted></video>
                </div>
            </a>
            `;
    });
    projectDisplay.innerHTML = projectElements.join("");
  } else {
    const filteredProjs = projects.filter((project) =>
      project.tags.includes(tag),
    );
    projectDisplay.innerHTML = filteredProjs
      .map((project) => {
        return `
            <a href="/project_page.html?projectId=${project.page_id}" class="btn primary full flex">
                <div class="project-card flex col">
                    <h5>${project.page_id}</h5>
                    <h3>${project.title}</h3>
                    <p>${project.client}</p>
                </div>
                <div class="project-video">
                    <video src="${project.video}" muted></video>
                </div>
            </a>
            `;
      })
      .join("");
  }
};

const filterProjs = (tag) => {
  if (tag) {
    populateProjs(tag);
    return;
  }
};

populateTags();
populateProjs();
