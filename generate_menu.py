import os
import json

# SEARCH_DIR = r"C:\Users\nehab\Desktop\sphare-research-lab"
SEARCH_DIR = "./sphare-research-lab"

OUTPUT_FILE = "./assets/js/menu.json"
# OUTPUT_FILE = r"C:\Users\nehab\Desktop\sphare-codex\assets\js\menu.json"

WEB_ROOT = r"C:\Users\nehab\Desktop\sphare-codex"


def generate_structure(current_dir):
    structure = []
    if not os.path.exists(current_dir):
        print(f"Error: Folder '{current_dir}' not found")
        return []

    try:
        items = os.listdir(current_dir)
        # print("this is the list of directory")
        # print(items)
        items.sort()
        # print(items)
    except PermissionError:
        return []

    for item in items:
        if item.startswith("."):
            continue

        full_path = os.path.join(current_dir, item)
        # print(full_path)

        if os.path.isdir(full_path):
            children = generate_structure(full_path)

            if children:
                structure.append(
                    {"title": item, "type": "folder", "children": children}
                )

        elif item.lower().endswith((".md", ".html")):
            rel_path = os.path.relpath(full_path, WEB_ROOT)
            web_path = rel_path.replace("\\", "/")
            # print(web_path)
            structure.append({"title": item, "type": "file", "path": web_path})
    return structure


if __name__ == "__main__":
    print(f"scanning directory:{SEARCH_DIR}...")
    menu_data = generate_structure(SEARCH_DIR)

    if menu_data:
        os.makedirs(os.path.dirname(OUTPUT_FILE), exist_ok=True)

        with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
            json.dump(menu_data, f, indent=4)
            print(f"✅ Success! Menu generated at: {OUTPUT_FILE}")
    else:
        print(f"Data is empty, I think you moved the folder")
