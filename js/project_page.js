import { projects } from "./main.js";

const projId = document.getElementById("project-id");
const projTitle = document.getElementById("project-title");
const projDesc = document.getElementById("project-description");
const projChannel = document.getElementById("project-channel");
const projVideo = document.getElementById("project-video");

const projDetails = document.getElementById("project-details");
const projTechniques = document.getElementById("project-techniques");
const projClient = document.getElementById("project-client");
const projPurpose = document.getElementById("project-purpose");

const projPrevVideo = document.getElementById("project-prev-video");
const projNextVideo = document.getElementById("project-next-video");

const prevProj = document.getElementById("project-prev-video");
const nextProj = document.getElementById("project-next-video");

const queryParams = new URLSearchParams(window.location.search);
const pageId = queryParams.get("projectId");

const currentProject = projects.find((proj) => proj.page_id === pageId);

const prevProject =
  currentProject.id - 1 > 0
    ? projects.find((proj) => proj.id === currentProject.id - 1)
    : projects.find((proj) => proj.id === projects.length);
const nextProject =
  currentProject.id < projects.length
    ? projects.find((proj) => proj.id === currentProject.id + 1)
    : projects.find((proj) => proj.id === 1);

const populateProjectPage = (project) => {
  projId.textContent = "P" + project.page_id;
  projTitle.textContent = project.title;
  projDesc.textContent = project.description;
  projDetails.textContent = project.project_summary;
  projTechniques.textContent = `${project.techniques.join(", ")}`;
  projClient.textContent = project.client;
  projPurpose.textContent = project.purpose;

  projVideo.innerHTML = (() => {
    return `
      <h5 id="project-channel">MAIN PROGRAM - CH0${project.id}</h5>
      <video autoplay loop muted class="main-video"><source src="${project.video}" type="video/mp4">
          Your browser does not support the video tag.
      </video>
    `;
  })();

  projPrevVideo.innerHTML = (() => {
    return `
        <h5>${prevProject?.title || "STILL A"}</h5>
        <video muted>
            <source
            src="${prevProject?.video || ""}"
            type="video/mp4"
            />
            Your browser does not support the video tag.
        </video>
        <a href="/project_page.html?projectId=${prevProject?.page_id || "#"}" class="btn primary full">
          ← PREV - P${prevProject?.page_id || "N/A"} ${prevProject?.title || "N/A"}
        </a>
    `;
  })();

  projNextVideo.innerHTML = (() => {
    return `
        <h5>${nextProject?.title || "STILL B"}</h5>
        <video muted>
            <source
            src="${nextProject?.video || ""}"
            type="video/mp4"
            />
            Your browser does not support the video tag.
        </video>
        <a href="/project_page.html?projectId=${nextProject?.page_id || "#"}" class="btn primary full">
          NEXT - P${nextProject?.page_id || "N/A"} ${nextProject?.title || "N/A"} →
        </a>
    `;
  })();
};

populateProjectPage(currentProject);
