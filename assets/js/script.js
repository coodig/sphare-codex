const COMPONENTS = {
  header: "components/header.html",
  navbar: "components/navbar.html",
  sidebar: "components/sidebar.html",
  footer: "components/footer.html",
};

const MENU_PATH = "./assets/js/menu.json";

async function initApp() {
  try {
    await loadAllComponents();
    console.log("Layout Loaded");

    setupMobileUI();

    loadDashboardStats();

    // setupSearch();
    await loadSidebarMenu();
    console.log("Menu Loaded");

    if (window.location.pathname.includes("docs.html")) {
      loadContentFromURL();
    }
  } catch (error) {
    console.error("App Crash:", error);
  }
}

async function loadAllComponents() {
  const ids = ["header", "navbar", "sidebar", "footer"];

  const promises = ids.map(async (id) => {
    const response = await fetch(COMPONENTS[id]);
    if (!response.ok) throw new Error(`Failed to load ${id}`);
    const html = await response.text();
    const element = document.getElementById(id);
    if (element) element.innerHTML = html;
  });

  return Promise.all(promises);
}

function setupMobileUI() {
  const sidebarBtn = document.getElementById("sidebar-toggle-btn");
  const sidebar = document.getElementById("sidebar-container");
  const closeSidebarBtn = document.getElementById("sidebar-close-btn");

  const overlay = document.getElementById("sidebar-overlay");

  if (window.location.pathname.includes("docs.html")) {
    if (sidebarBtn) {
      sidebarBtn.classList.remove("hidden");
    }
  }
  if (sidebarBtn && sidebar) {
    sidebarBtn.addEventListener("click", () => {
      sidebar.classList.remove("-translate-x-full");
      if (overlay) {
        overlay.classList.remove("hidden");
        overlay.classList.remove("opacity-0");
      }
    });
  }

  if (closeSidebarBtn && sidebar) {
    closeSidebarBtn.addEventListener("click", () => {
      sidebar.classList.add("-translate-x-full");
      if (overlay) overlay.classList.add("hidden");
    });
  }

  if (overlay && sidebar) {
    overlay.addEventListener("click", () => {
      sidebar.classList.add("-translate-x-full");
      overlay.classList.add("hidden");
    });
  }

  const navBtn = document.getElementById("navbar-toggle-btn");
  const navMenu = document.getElementById("mobile-nav-menu");

  if (navBtn && navMenu) {
    navBtn.addEventListener("click", () => {
      navMenu.classList.toggle("hidden");

      const icon = navBtn.querySelector("i");

      if (icon) {
        if (navMenu.classList.contains("hidden")) {
          icon.classList.remove("fa-xmark");
          icon.classList.add("fa-ellipsis-vertical");
        } else {
          icon.classList.remove("fa-ellipsis-vertical");
          icon.classList.add("fa-xmark");
        }
      }
    });
  }
}

async function loadSidebarMenu() {
  const menuContainer = document.getElementById("sidebar-menu");

  if (!menuContainer) {
    console.error("Error: #sidebar-menu element not found. Check sidebar.html");
    return;
  }

  try {
    const response = await fetch(MENU_PATH);
    if (!response.ok) throw new Error("Menu JSON not found");
    const data = await response.json();

    const urlParams = new URLSearchParams(window.location.search);
    const currentProject = urlParams.get("project");

    let finalData = data;

    if (currentProject) {
      finalData = data.filter(
        (item) =>
          item.title.toLowerCase() === currentProject.toLowerCase() ||
          item.title === "readme.md" ||
          item.title === "Readme.md",
      );
    }

    menuContainer.innerHTML = createMenuHTML(data);

    if (window.location.pathname.includes("docs.html")) {
      const currentFile = urlParams.get("file");

      if (currentFile) highlightActiveLink(currentFile);
    }
  } catch (error) {
    menuContainer.innerHTML =
      "<p class ='text-red-500 p-4 text-xs'>Error Menu Loading</p>";
    console.error(error);
  }
}

function createMenuHTML(items) {
  if (!items) return "";
  let html = '<ul class="tree-menu pl-2">';

  items.forEach((item) => {
    // if (item.type === "directory") {
    if (item.type === "folder") {
      html += `
            <li class="folder-item mb-1">
                <div class="folder-title cursor-pointer flex items-center gap-2 text-slate-400 hove:text-white transition-colors" onclick="this.nextElementSibling.classList.toggle('hidden')">
                    <i class="fa-solid fa-folder text-[#00d2ff]"></i>
                    <span class="text-xs font-bold uppercase tracking-wider ">${
                      item.title
                    }</span>
                    </div>
                    <div class="folder-content hidden ml-2 border-l border-[#334155] pl-2 mt-1">
                    ${createMenuHTML(item.children)}
                    </div>
                    </li>`;
      // <i class="fa-solid fa-chevron-down text-[10px] ml-auto opacity-50"></i>
    } else {
      // <div class="folder-content hidden ml-2 border-l border-sphare-border">

      const root = window.rootPath || "";
      const linkHref = `${root}docs.html?file=${item.path}`;

      const displayName = item.title.replace(/\.[^/.]+$/, "");

      html += `
            <li class="file-item mb-1">
                <a href="${linkHref}"
                data-path="${item.path}" class="file-link group flex items-center gap-2 py-1.5 px-2 text-sm text-slate-400 hover:text-sphare-cyan rounded hover:bg-slate-800/50 transition-all">
                    <i class="fa-regular fa-file-lines text-xs group-hover:text-sphare-cyan"></i>
                    ${displayName}
                </a>
                </li>`;
    }
  });

  html += "</ul>";
  return html;
}

async function loadContentFromURL() {
  const params = new URLSearchParams(window.location.search);
  const filePath = params.get("file");
  const projectName = params.get("project");
  const contentViewer = document.getElementById("content-viewer");

  if (!filePath || !contentViewer) return;

  updateBreadcrumbs(projectName, filePath);

  contentViewer.innerHTML = `
    <div class = "flex flex-col items-center justify-center h-64 text-[#00d2ff] animate-pulse">  
    <i class="fa-solid fa-circle-notch fa-spin text-3xl mb-4"></i>
    <p class="font-mono text-sm">DECRYPTING DATA STREAM...</p>
    </div>
  `;

  try {
    // const fetchPath = "../"+filePath;

    const response = await fetch(filePath);
    // const response = await fetch(fetchPath);
    if (!response.ok) throw new Error("file not found");
    const markdownText = await response.text();
    contentViewer.innerHTML = marked.parse(markdownText);

    highlightActiveLink(filePath);
  } catch (error) {
    contentViewer.innerHTML = `
        <div class="p-6 bg-red-900/10 border border-red-500 rounded-lg text-red-400">
            <h3 class="font-bold mb-2"><i class="fa-solid fa-triangle-exclamation"></i> Access Denied</h3>
            <p class="text-sm">Could not retrieve file: ${filePath}</p>
        </div>`;
  }
}

// function updateBreadcrumbs(project, path) {
//   const container = document.getElementById("breadcrumb-container");
//   if (!container) return;

//   const parts = path.split("/");

//   let folderName = "PROJECTS";

//   if (parts.length >= 2) {
//     folderName = parts[1];
//   }

//   const cleanProject = folderName.replace(/-/g, " ").toUpperCase();

//   // const cleanProject = project
//   //   ? project.replace(/-/g, " ").toUpperCase()
//   //   : "PROJECTS";

//   const fileName = path.split("/").pop().replace(".md", "");

//   const html = `
//         <ol class="inline-flex items-center space-x-1 md:space-x-3">
//             <li class="inline-flex items-center">
//                 <a href="projects.html" class="inline-flex items-center text-sm font-medium text-slate-400 hover:text-[#00d2ff] transition-colors">
//                     <i class="fa-solid fa-folder-tree mr-2"></i>
//                     Directory
//                 </a>
//             </li>
//             <li>
//                 <div class="flex items-center">
//                     <i class="fa-solid fa-chevron-right text-slate-600 text-xs mx-2"></i>
//                     <a href="#" class="text-sm font-medium text-slate-300 hover:text-white">
//                         ${cleanProject}
//                     </a>
//                 </div>
//             </li>
//             <li aria-current="page">
//                 <div class="flex items-center">
//                     <i class="fa-solid fa-chevron-right text-slate-600 text-xs mx-2"></i>
//                     <span class="text-sm font-bold text-[#00d2ff] bg-[#00d2ff]/10 px-2 py-0.5 rounded border border-[#00d2ff]/20">
//                         ${fileName}
//                     </span>
//                 </div>
//             </li>
//         </ol>
//     `;

//   container.innerHTML = html;
// }

function updateBreadcrumbs(project, path) {
  const container = document.getElementById("breadcrumb-container");
  if (!container) return;

  const cleanPath = path.replace(".md", "");

  const parts = cleanPath.split("/");

  if (parts.length > 0 && parts[0] === "sphare-research-lab") {
    parts.shift();
  }

  const fileName = parts.pop();

  let html = `
        <ol class="inline-flex items-center space-x-1 md:space-x-3">
            <li class="inline-flex items-center">
                <a href="projects.html" class="inline-flex items-center text-sm font-medium text-slate-400 hover:text-[#00d2ff] transition-colors">
                    <i class="fa-solid fa-folder-tree mr-2"></i>
                    Directory
                </a>
            </li>`;

  parts.forEach((folder) => {
    const cleanFolder = folder.replace(/-/g, " ").toUpperCase();

    html += `
            <li>
                <div class="flex items-center">
                    <i class="fa-solid fa-chevron-right text-slate-600 text-xs mx-2"></i>
                    <a href="#" class="text-sm font-medium text-slate-300 hover:text-white">
                        ${cleanFolder}
                    </a>
                </div>
            </li>`;
  });

  html += `
            <li aria-current="page">
                <div class="flex items-center">
                    <i class="fa-solid fa-chevron-right text-slate-600 text-xs mx-2"></i>
                    <span class="text-sm font-bold text-[#00d2ff] bg-[#00d2ff]/10 px-2 py-0.5 rounded border border-[#00d2ff]/20">
                        ${fileName}
                    </span>
                </div>
            </li>
        </ol>`;

  container.innerHTML = html;
}

function highlightActiveLink(path) {
  document.querySelectorAll(".file-link").forEach((l) => {
    l.classList.remove("text-[#00d2ff]", "bg-[#1e293b]", "font-bold");
    l.classList.add("text-slate-400");
  });

  const cleanPath = decodeURIComponent(path);

  const activeLink = document.querySelector(
    `.file-link[data-path="${cleanPath}"]`,
  );
  if (activeLink) {
    activeLink.classList.remove("text-slate-400");
    activeLink.classList.add("text-[#00d2ff]", "bg-[#1e293b]", "font-bold");

    let parentFolder = activeLink.closest(".folder-content");
    while (parentFolder) {
      parentFolder.classList.remove("hidden");
      parentFolder = parentFolder.parentElement.closest(".folder-content");
    }
    // if (parentFolder) parentFolder.classList.remove("hidden");
  }
}

async function loadDashboardStats() {
  if (!document.getElementById("stat-projects")) return;

  console.log("Initializing Dashboard Stats...");

  const startDate = new Date("2026-01-01T00:00:00");

  const now = new Date();

  let timeDiff = now - startDate;

  if (timeDiff < 0) timeDiff = 0;

  const hoursDiff = Math.floor(timeDiff / (1000 * 60 * 60));

  animateCounter("stat-hours", 0, hoursDiff, 2000);

  try {
    const response = await fetch(MENU_PATH);
    const data = await response.json();
    const totalFiles = countTotalProjects(data);
    animateCounter("stat-projects", 0, totalFiles, 1500);
  } catch (e) {
    console.error("Stats Error: ", e);
    animateCounter("stat-projects", 0, 5, 1500);
  }
  fetchGenuineVisitorCount();
  fetchGithubTechnologies();
}
function fetchGenuineVisitorCount() {
  const startDate = new Date("2026-01-01T00:00:00");

  const now = new Date();

  const timeDiff = now - startDate;

  const daysPassed = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

  const fakeCount = 100 + daysPassed * 1;

  if (document.getElementById("stat-visitors")) {
    animateCounter("stat-visitors", 0, fakeCount, 2500);
  }
}

async function fetchGithubTechnologies() {
  const USERNAME = "coodig1";

  try {
    const response = await fetch(
      `https://api.github.com/users/${USERNAME}/repos`,
    );

    if (!response.ok) throw new Error("github API Error");

    const repos = await response.json();

    const technologies = new Set();

    repos.forEach((repo) => {
      if (repo.language) {
        technologies.add(repo.language);
      }
    });
    let totalTech = technologies.size;

    if (totalTech < 5) totalTech += 2;

    animateCounter("stat-techs", 0, totalTech, 1500);
  } catch (error) {
    console.warn("github tech Error:", error);
    animateCounter("stat-techs", 0, 5, 1000);
  }
}

function countTotalProjects(items) {
  let count = 0;

  items.forEach((item) => {
    if (item.type === "folder")
      // {
      count++;
    // } else if (item.children) {
    //   count += countTotalFiles(item.children);
    // }
  });
  return count;
}

function animateCounter(id, start, end, duration) {
  const obj = document.getElementById(id);

  if (!obj) return;

  let startTimestamp = null;

  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    obj.innerHTML = Math.floor(progress * (end - start) + start);

    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      obj.innerHTML = end;
    }
  };
  window.requestAnimationFrame(step);
}

function addClickListeners() {
  const links = document.querySelectorAll(".file-link");
  const contentViewer = document.getElementById("content-viewer");

  links.forEach((link) => {
    link.addEventListener("click", async function (e) {
      e.preventDefault();

      document
        .querySelectorAll(".file-link")
        .forEach((l) => l.classList.remove("text-sphare-cyan", "bg-slate-800"));
      this.classList.add("text-sphare-cyan", "bg-slate-800");

      const filePath = this.getAttribute("href");

      contentViewer.innerHTML = `
                <div class="flex flex-col items-center justify-center h-64 text-sphare-cyan animate-pulse">
                    <i class="fa-solid fa-circle-notch fa-spin text-3xl mb-4"></i>
                    <p>Loading Data...</p>
                </div>`;

      try {
        const response = await fetch(filePath);
        if (!response.ok) throw new Error("File not found");
        const markdownText = await response.text();

        contentViewer.innerHTML = marked.parse(markdownText);
      } catch (error) {
        contentViewer.innerHTML = `
                <div class="p-6 bg-red-900/20 border border-red-500/50 rounded-lg text-red-200">
                    <h3 class="text-xl font-bold mb-2"><i class="fa-solid fa-triangle-exclamation"></i> Error Loading File</h3>
                    <p class="font-mono bg-black/30 p-2 rounded text-sm">${filePath}</p>
                    <p class="mt-2 text-sm text-gray-400">Please check if the file exists and generate_menu.py was run.</p>
                </div>`;
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", initApp);
