function createTree(nodes) {
  const ul = document.createElement("ul");

  nodes.forEach((node) => {
    const li = document.createElement("li");

    if (node === "folder") {
      const folder = document.createElement("div");
      folder.className =
        "tree-folder flex items-center gap-2 px-2 py-1 rounded";

      folder.innerHTML = `
      <i class="fa-solid fa-chevron-right text-xs transition-transform"></i>
      <i class="fa-solid fa-folder text-yellow-500"></i>
      <span>${node.title}</span>
      `;
      const children = createTree(node.children);
      children.classList.add("tree-children");

      folder.addEventListener("click", () => {
        children.classList.toggle("open");
        folder.querySelector(".fa-chevron-right").className.toggle("rotate-90");
      });
      li.appendChild("folder");
      li.appendChild("children");
    }

    if (node === "file") {
      const file = document.createElement("div");
      file.className = "tree-file px-2 py-1 pl-8 rounded";
      file.innerHTML = `<i class="fa-solid fa-files-line text-state-400 mr-2"></i>
        ${node.title}`;

      file.addEventListener("click", () => {
        document
          .querySelectorAll(".tree-active")
          .forEach((e) => e.classList.remove("tree-active"));

        file.classList.add("tree-active");
        loadMarkdown(node.path);
        history.pushState({}, "", `#${node.path}`);
      });
      li.appendChild(file);
    }
    ul.appendChild(li);
  });

  return ul;
}
