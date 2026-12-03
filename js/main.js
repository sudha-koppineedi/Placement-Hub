(function () {
  const data = window.PLACEMENT_RESOURCES;
  const pageId = document.body.dataset.page;
  const base = document.body.dataset.base;
  const currentPage = data.pages[pageId];
  const app = document.getElementById("app");

  const icons = {
    code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-13-2 18"></path></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7v14m0-14C9 4.5 5.5 4 3 5v14c2.5-1 6-.5 9 2m0-14c3-2.5 6.5-3 9-2v14c-2.5-1-6-.5-9 2"></path></svg>',
    calculator: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="2"></rect><path d="M8 6h8v4H8zm0 8h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"></path></svg>',
    brain: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4a3 3 0 0 0-5 2 3 3 0 0 0-1 5 3 3 0 0 0 1 5 3 3 0 0 0 5 3V4Zm6 0a3 3 0 0 1 5 2 3 3 0 0 1 1 5 3 3 0 0 1-1 5 3 3 0 0 1-5 3V4ZM9 8H7m2 5H6m9-5h2m-2 5h3m-6-9v16"></path></svg>',
    layers: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"></path></svg>',
    monitor: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="1.5"></rect><path d="M8 21h8m-4-4v4"></path></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="4"></rect><path d="m10 9 5 3-5 3V9Z"></path></svg>',
    document: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><path d="M14 2v6h6M8 13h8m-8 4h8"></path></svg>',
    globe: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20M12 2a15 15 0 0 1 0 20m0-20a15 15 0 0 0 0 20"></path></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"></path></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 11v5m0-8h.01"></path></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7"></path></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4"></path></svg>'
  };

  function icon(name) {
    return icons[name] || icons.globe;
  }

  function safeText(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function resourceCard(resource) {
    return '<article class="resource-card">' +
      '<div class="resource-icon">' + icon(resource.icon) + '</div>' +
      '<div class="resource-copy"><h3>' + safeText(resource.title) + '</h3>' +
      '<span class="resource-type">' + safeText(resource.type) + '</span>' +
      '<p>' + safeText(resource.description) + '</p></div>' +
      '<a class="resource-link" href="' + safeText(resource.url) + '" target="_blank" rel="noopener noreferrer">Open Resource <span aria-hidden="true">→</span></a>' +
      '</article>';
  }

  function sectionMarkup(section) {
    const content = section.resources.length
      ? '<div class="resource-list">' + section.resources.map(resourceCard).join("") + '</div>'
      : '<p class="empty-state">Resources will be added here.</p>';
    return '<section class="content-section"><div class="section-heading"><h2>' + safeText(section.title) + '</h2></div>' + content + '</section>';
  }

  function renderHome() {
    return '<main id="main-content" class="main-content">' +
      '<section class="hero"><div><p class="eyebrow">A curated student resource library</p><h1>Placement Hub</h1><p>Your one-stop destination for placement resources.</p></div></section>' +
      '<section class="content-section home-categories"><div class="section-heading"><h2>Explore Categories</h2><span></span></div>' +
      '<div class="category-grid">' + data.categories.map(function (category) {
        return '<a class="category-card tone-' + category.tone + '" href="' + base + category.href + '">' +
          '<span class="category-icon">' + icon(category.icon) + '</span><span class="category-copy"><strong>' + safeText(category.title) + '</strong><small>' + safeText(category.description) + '</small></span>' +
          '<span class="category-arrow">' + icon("arrow") + '</span></a>';
      }).join("") + '</div></section></main>';
  }

  function renderCategory() {
    const sections = currentPage.subjects
      ? currentPage.subjects.map(function (subject) { return sectionMarkup(subject); }).join("")
      : currentPage.sections.map(sectionMarkup).join("");
    return '<main id="main-content" class="main-content page-content"><a class="back-link" href="' + base + 'index.html">← <span>Back to Home</span></a>' +
      '<header class="page-header"><p class="eyebrow">Placement Hub / ' + safeText(currentPage.title) + '</p><h1>' + safeText(currentPage.title) + '</h1><p>' + safeText(currentPage.intro) + '</p></header>' +
      sections + '</main>';
  }

  function renderAbout() {
    return '<main id="main-content" class="main-content page-content"><a class="back-link" href="' + base + 'index.html">← <span>Back to Home</span></a>' +
      '<header class="page-header"><p class="eyebrow">Placement Hub / About</p><h1>About Placement Hub</h1></header>' +
      '<section class="about-panel"><h2>A focused library for placement preparation</h2><p>Placement Hub brings together carefully selected learning resources, notes, coding sheets and practice platforms for software engineering placements.</p><p>It was created to make useful preparation materials easier for students to find and revisit, all in one simple, shareable place.</p></section></main>';
  }

  function navigation() {
    const links = [{ id: "home", title: "Home", href: base + "index.html", icon: "home" }]
      .concat(data.categories.map(function (category) {
        return { id: category.id, title: category.title, href: base + category.href, icon: category.icon };
      }))
      .concat([{ id: "about", title: "About", href: base + "pages/about.html", icon: "info" }]);
    return '<aside class="sidebar" id="sidebar"><a class="brand" href="' + base + 'index.html"><span class="brand-icon">' + icon("code") + '</span><span>Placement<br>Hub</span></a>' +
      '<nav aria-label="Main navigation"><ul>' + links.map(function (link) {
        return '<li><a class="nav-link ' + (pageId === link.id ? "is-active" : "") + '" ' + (pageId === link.id ? 'aria-current="page"' : "") + ' href="' + link.href + '">' + icon(link.icon) + '<span>' + safeText(link.title) + '</span></a></li>';
      }).join("") + '</ul></nav><p class="sidebar-note">Prepare. Practice.<br>Get Placed.</p></aside>';
  }

  function flattenResources() {
    const categoryItems = data.categories.map(function (category) {
      return {
        title: category.title,
        type: "Category",
        description: category.description,
        url: base + category.href,
        category: "Placement Hub",
        internal: true,
        searchText: [category.title, category.description].join(" ").toLowerCase()
      };
    });
    return Object.keys(data.pages).reduce(function (all, categoryId) {
      const page = data.pages[categoryId];
      const groups = page.subjects || page.sections || [];
      groups.forEach(function (group) {
        group.resources.forEach(function (resource) {
          all.push({
            title: resource.title,
            type: resource.type,
            description: resource.description,
            url: resource.url,
            category: page.title,
            searchText: [resource.title, resource.type, resource.description, page.title, group.title].join(" ").toLowerCase()
          });
        });
      });
      return all;
    }, categoryItems);
  }

  function searchMarkup(resources) {
    return '<div class="search-wrap"><label class="search-box">' + icon("search") +
      '<input id="resource-search" type="search" placeholder="Search for resources..." autocomplete="off" aria-label="Search for resources" aria-controls="search-results" aria-expanded="false"></label>' +
      '<div class="search-results" id="search-results" role="listbox" aria-label="Search results" hidden></div></div>';
  }

  app.innerHTML = navigation() +
    '<div class="workspace"><header class="topbar"><button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false">' +
    '<span></span><span></span><span></span></button>' + searchMarkup() +
    '<button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch to ' + (document.documentElement.dataset.theme === "dark" ? "light" : "dark") + ' theme" aria-pressed="' + (document.documentElement.dataset.theme === "dark") + '">' +
    (document.documentElement.dataset.theme === "dark" ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.5A8.5 8.5 0 0 1 8.5 3.8 8.5 8.5 0 1 0 20.2 15.5Z"></path></svg>') +
    '</button></header>' + (pageId === "home" ? renderHome() : pageId === "about" ? renderAbout() : currentPage ? renderCategory() : renderHome()) + '</div>';

  const searchInput = document.getElementById("resource-search");
  const results = document.getElementById("search-results");
  const resources = flattenResources();
  searchInput.addEventListener("input", function () {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
      results.hidden = true;
      results.innerHTML = "";
      searchInput.setAttribute("aria-expanded", "false");
      return;
    }
    const matches = resources.filter(function (resource) { return resource.searchText.includes(query); }).slice(0, 8);
    results.innerHTML = matches.length ? matches.map(function (resource) {
      return '<a class="search-result" role="option" href="' + safeText(resource.url) + '"' +
        (resource.internal ? "" : ' target="_blank" rel="noopener noreferrer') + '><span><strong>' +
        safeText(resource.title) + '</strong><small>' + safeText(resource.category) + ' · ' + safeText(resource.type) +
        '</small></span><span aria-hidden="true">' + (resource.internal ? "→" : "↗") + '</span></a>';
    }).join("") : '<p class="search-empty">No resources found. Try another search.</p>';
    results.hidden = false;
    searchInput.setAttribute("aria-expanded", "true");
  });
  searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      results.hidden = true;
      searchInput.setAttribute("aria-expanded", "false");
      searchInput.blur();
    }
  });
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".search-wrap")) {
      results.hidden = true;
      searchInput.setAttribute("aria-expanded", "false");
    }
  });
  document.querySelector("[data-theme-toggle]").addEventListener("click", window.togglePlacementTheme);
  const menuToggle = document.querySelector(".menu-toggle");
  menuToggle.addEventListener("click", function () {
    const isOpen = document.body.classList.toggle("nav-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
}());
