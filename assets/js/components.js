async function loadComponent(id, file) {
  try {
    const res = await fetch(file);
    if (!res.ok) throw new Error(`failed to load ${file}`);
    const html = await res.text();
    document.getElementById(id).innerHTML = html;
    if (id === "sidebar") {
      document.dispatchEvent(new Event("sidebarLoaded"));
    }
  } catch (err) {
    console.error(err);
  }
}

loadComponent("navbar", "components/navbar.html");
loadComponent("sidebar", "components/sidebar.html");
loadComponent("footer", "components/footer.html");
