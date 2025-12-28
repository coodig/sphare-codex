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
    footer: "components/footer.html"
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

    } catch (error) {
        console.error("App Crash:", error);
    }
}

// Function to load HTML components
async function loadAllComponents() {
    const ids = ['navbar', 'sidebar', 'footer'];
    
    // Promise.all use kiya taaki teeno ek saath load ho, par wait kare
    const promises = ids.map(async (id) => {
        const response = await fetch(COMPONENTS[id]);
        if (!response.ok) throw new Error(`Failed to load ${id}`);
        const html = await response.text();
        const element = document.getElementById(id);
        if(element) element.innerHTML = html;
    });

    return Promise.all(promises);
}

// Function to load and render Menu
async function loadSidebarMenu() {
    const menuContainer = document.getElementById("sidebar-menu");
    
    // Yaha check lagaya hai ki agar sidebar HTML load nahi hua to crash na kare
    if (!menuContainer) {
        console.error("Error: #sidebar-menu element not found. Check sidebar.html");
        return;
    }

    try {
        const response = await fetch(MENU_PATH);
        if (!response.ok) throw new Error("Menu JSON not found");
        const data = await response.json();
        
        menuContainer.innerHTML = createMenuHTML(data);
        addClickListeners(); // Links activate karo
    } catch (error) {
        menuContainer.innerHTML = "<p class='text-red-400 p-4'>Error loading menu</p>";
        console.error(error);
    }
}

// Recursive Menu HTML Generator
function createMenuHTML(items) {
    if (!items) return "";
    let html = '<ul class="tree-menu">';
    
    items.forEach((item) => {
        if (item.type === "folder") {
            html += `
            <li class="folder-item">
                <div class="folder-title" onclick="this.nextElementSibling.classList.toggle('hidden')">
                    <i class="fa-solid fa-folder text-yellow-500"></i>
                    <span>${item.title}</span>
                    <i class="fa-solid fa-chevron-down text-xs ml-auto opacity-50"></i>
                </div>
                <div class="folder-content hidden ml-2 border-l border-sphare-border">
                    ${createMenuHTML(item.children)}
                </div>
            </li>`;
        } else {
            html += `
            <li class="file-item">
                <a href="${item.path}" class="file-link group flex items-center gap-2 py-1 px-2 text-sm text-slate-400 hover:text-sphare-cyan rounded hover:bg-slate-800/50 transition-all">
                    <i class="fa-regular fa-file-lines text-xs group-hover:text-sphare-cyan"></i>
                    ${item.title}
                </a>
            </li>`;
        }
    });
    
    html += "</ul>";
    return html;
}

// Click Listener for Markdown Files
function addClickListeners() {
    const links = document.querySelectorAll(".file-link");
    const contentViewer = document.getElementById("content-viewer");

    links.forEach((link) => {
        link.addEventListener("click", async function (e) {
            e.preventDefault();

            // Active Class Styling
            document.querySelectorAll(".file-link").forEach(l => l.classList.remove("text-sphare-cyan", "bg-slate-800"));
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

// Start the Application
document.addEventListener("DOMContentLoaded", initApp);