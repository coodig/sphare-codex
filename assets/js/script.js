// document.addEventListener("DOMContentLoaded", function () {
//   const menuContainer = document.getElementById("sidebar-menu");
//   const contentViewer = document.getElementById("content-viewer");

//   fetch("./assets/js/menu.json")
//     .then((response) => {
//       if (!response.ok) {
//         throw new Error("HTTP Error" + response.status);
//       }
//       return response.json();
//     })
//     .then((data) => {
//       menuContainer.innerHTML = createMenuHTML(data);
//       addClickListeners();
//     })
//     .catch(function (error) {
//       console.log("Error" + error);
//       menuContainer.innerHTML =
//         "<p class='text-red-500'>Menu loading failed</p>";
//     });
// });

// function createMenuHTML(items) {
//   if (!items) return "";
//   let html = '<ul class="tree-menu">';
//   items.forEach((item) => {
//     if (item.type === "folder") {
//       html += `<li class="folder-item">
//       <span class="folder-name">📁${item.title}</span>
//       ${createMenuHTML(item.children)}</li>`;
//     } else {
//       html += `<li class = "file-item">
//         <a href="${item.path}" class="file-link" data-type = "markdown">
//         📃${item.title}
//         </a></li>`;
//     }
//   });
//   html += "</ul>";
//   return html;
// }

// function addClickListeners() {
//   const links = document.querySelectorAll(".file-link");
//   links.forEach((link) => {
//     link.addEventListener("click", function (e) {
//       e.preventDefault();

//       const filePath = this.getAttribute("href");
//       loadMarkdown(filePath);

//       document
//         .querySelectorAll(".file-link")
//         .forEach((l) => l.classList.remove("text-sphare-cyan"));
//       this.classList.add("text-sphare-cyan");
//     });
//   });
// }

// function loadMarkdown(path) {
//   const contentViewer = document.getElementById("content-viewer");
//   contentViewer.innerHTML = "<p class='text-gray-400'>Loading Content</p>";

//   fetch(path)
//     .then((response) => {
//       if (!response.ok) throw new Error("File not found");
//       return response.text();
//     })
//     .then((markdownText) => {
//       const htmlContent = marked.parse(markdownText);
//       contentViewer.innerHTML = htmlContent;
//     })
//     .catch((error) => {
//       contentViewer.innerHTML = `
//       <div class="p-4 bg-red-900/20 border border-red-500 rounded text-red-200">
//                     <h3 class="font-bold">Error Loading File</h3>
//                     <p>Path: ${path}</p>
//                     <p>Detail: ${error.message}</p>
//                     <p class="text-sm mt-2 text-gray-400">Make sure 'sphare-research-lab' folder is inside 'sphare-codex'.</p>
//                 </div>`;
//     });
// }

// Configuration
const COMPONENTS = {
  navbar: "components/navbar.html",
  sidebar: "components/sidebar.html",
  footer: "components/footer.html",
};

const MENU_PATH = "./assets/js/menu.json";

// Main Initialization Function (Sab kuch sequence me chalayega)
async function initApp() {
  try {
    // Step 1: Load Layout (Navbar, Sidebar, Footer)
    await loadAllComponents();
    console.log("Layout Loaded");

    // Step 2: Load Menu (Sidebar load hone ke baad hi ye chalega)
    await loadSidebarMenu();
    console.log("Menu Loaded");

    if (window.location.pathname.includes("docs.html")) {
      loadContentFromURL();
    }
  } catch (error) {
    console.error("App Crash:", error);
  }
}

// Function to load HTML components
async function loadAllComponents() {
  const ids = ["navbar", "sidebar", "footer"];

  // Promise.all use kiya taaki teeno ek saath load ho, par wait kare
  const promises = ids.map(async (id) => {
    const response = await fetch(COMPONENTS[id]);
    if (!response.ok) throw new Error(`Failed to load ${id}`);
    const html = await response.text();
    const element = document.getElementById(id);
    if (element) element.innerHTML = html;
  });

  return Promise.all(promises);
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
          item.title === "Readme.md"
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

// Recursive Menu HTML Generator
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

      const displayName = item.title.replace(/\.[^/.]+$/,"");

      html += `
            <li class="file-item mb-1">
                <a href="${linkHref}"
                data-path="${item.path}" class="file-link group flex items-center gap-2 py-1.5 px-2 text-sm text-slate-400 hover:text-sphare-cyan rounded hover:bg-slate-800/50 transition-all">
                    <i class="fa-regular fa-file-lines text-xs group-hover:text-sphare-cyan"></i>
                    ${displayName}
                </a>
                </li>`;
    }
    // <a href="${item.path}" class="file-link group flex items-center gap-2 py-1 px-2 text-sm text-slate-400 hover:text-sphare-cyan rounded hover:bg-slate-800/50 transition-all">
    //     <i class="fa-regular fa-file-lines text-xs group-hover:text-sphare-cyan"></i>
    //     ${item.title}
    // </a>
  });

  html += "</ul>";
  return html;
}

async function loadContentFromURL() {
  const params = new URLSearchParams(window.location.search);
  const filePath = params.get("file");
  const contentViewer = document.getElementById("content-viewer");

  if (!filePath || !contentViewer) return;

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

function highlightActiveLink(path) {
    // Purane active hatao
    document.querySelectorAll(".file-link").forEach(l => {
        l.classList.remove("text-[#00d2ff]", "bg-[#1e293b]", "font-bold");
        l.classList.add("text-slate-400");
    });

    // Naya active lagao
    const cleanPath = decodeURIComponent(path);
    
    const activeLink = document.querySelector(`.file-link[data-path="${path}"]`);
    if (activeLink) {
        activeLink.classList.remove("text-slate-400");
        activeLink.classList.add("text-[#00d2ff]", "bg-[#1e293b]", "font-bold");
        
        // Agar folder band hai to khol do (Optional, thoda advanced hai)
        let parentFolder = activeLink.closest('.folder-content');
        if(parentFolder) parentFolder.classList.remove('hidden');
    }
}

// Click Listener for Markdown Files
function addClickListeners() {
  const links = document.querySelectorAll(".file-link");
  const contentViewer = document.getElementById("content-viewer");

  links.forEach((link) => {
    link.addEventListener("click", async function (e) {
      e.preventDefault();

      // Active Class Styling
      document
        .querySelectorAll(".file-link")
        .forEach((l) => l.classList.remove("text-sphare-cyan", "bg-slate-800"));
      this.classList.add("text-sphare-cyan", "bg-slate-800");

      const filePath = this.getAttribute("href");

      // Loading State
      contentViewer.innerHTML = `
                <div class="flex flex-col items-center justify-center h-64 text-sphare-cyan animate-pulse">
                    <i class="fa-solid fa-circle-notch fa-spin text-3xl mb-4"></i>
                    <p>Loading Data...</p>
                </div>`;

      try {
        const response = await fetch(filePath);
        if (!response.ok) throw new Error("File not found");
        const markdownText = await response.text();

        // Parse and set content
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
