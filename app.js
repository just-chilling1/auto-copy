const categoriesEl = document.getElementById("categories");
const toastEl = document.getElementById("toast");
let toastTimeout;

function showToast(message) {
  clearTimeout(toastTimeout);
  toastEl.textContent = message;
  toastEl.classList.add("visible");

  toastTimeout = setTimeout(() => {
    toastEl.classList.remove("visible");
  }, 2000);
}

async function copyToClipboard(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`Copied "${label}"`);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    showToast(`Copied "${label}"`);
  }
}

function renderCategories() {
  categoriesEl.innerHTML = "";

  COPY_DATA.forEach(({ category, subcategories }) => {
    const section = document.createElement("section");
    section.className = "category";

    const heading = document.createElement("h2");
    heading.textContent = category;
    section.appendChild(heading);

    const buttonGroup = document.createElement("div");
    buttonGroup.className = "button-group";

    subcategories.forEach(({ name, text }) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "copy-btn";
      button.textContent = name;
      button.title = text;
      button.addEventListener("click", () => copyToClipboard(text, name));
      buttonGroup.appendChild(button);
    });

    section.appendChild(buttonGroup);
    categoriesEl.appendChild(section);
  });
}

renderCategories();
