const pages = [
  "home", "about", "contact",
  "page1", "page2", "page3", "page4", "page5", "page6",
  "page7", "page8", "page9", "page10", "page11", "page12"
];

let currentPageIndex = 0;

function navigate(pageId) {
  const content = document.getElementById("content");
  const footerNav = document.getElementById("footer-nav");

  fetch(`pages/${pageId}.html`)
    .then(res => res.text())
    .then(html => {
      content.innerHTML = html;

      const pageIndex = pages.indexOf(pageId);
      currentPageIndex = pageIndex;

      footerNav.innerHTML = `
        ${pageIndex > 0 ? `<button onclick="goPrev()">Previous</button>` : ""}
        ${pageIndex < pages.length - 1 ? `<button onclick="goNext()">Next</button>` : ""}
      `;
    })
    .catch(() => {
      content.innerHTML = "<h2>404</h2><p>Page not found.</p>";
      footerNav.innerHTML = "";
    });
}

function goNext() {
  if (currentPageIndex < pages.length - 1) {
    navigate(pages[currentPageIndex + 1]);
  }
}

function goPrev() {
  if (currentPageIndex > 0) {
    navigate(pages[currentPageIndex - 1]);
  }
}

// Dark mode toggle
document.getElementById("darkToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Focus mode toggle
const focusToggle = document.getElementById("focusToggle");
const backFromFocus = document.getElementById("backFromFocus");

focusToggle.addEventListener("click", () => {
  document.body.classList.add("focus");
  backFromFocus.style.display = "block";
});

backFromFocus.addEventListener("click", () => {
  document.body.classList.remove("focus");
  backFromFocus.style.display = "none";
});

// Initial load
navigate("home");

