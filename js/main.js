// Small enhancements. The page works fully without this file.
(() => {
  const header = document.querySelector(".site-header");
  const name = document.querySelector("h1");
  const sections = [...document.querySelectorAll("[data-section]")];
  const links = [...document.querySelectorAll("nav a")];

  // Mark the current section, and show the name in the header once the heading has scrolled away.
  let queued = false;
  const update = () => {
    queued = false;
    header.classList.toggle("at-top", name.getBoundingClientRect().bottom > header.offsetHeight);
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4 && scrollY > 0;
    const passed = sections.filter((s) => s.getBoundingClientRect().top <= innerHeight / 3);
    const current = atEnd ? sections.at(-1) : passed.at(-1) || sections[0];
    links.forEach((a) => {
      if (a.hash === "#" + current.id) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  };
  const queue = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  update();

  // Open figures at full size over the page. Without this, the link opens the image itself.
  const viewer = document.createElement("dialog");
  viewer.className = "viewer";
  viewer.setAttribute("aria-label", "Enlarged figure");
  viewer.innerHTML = '<button type="button">Close</button><div tabindex="0"><img alt=""></div>';
  document.body.append(viewer);
  const large = viewer.querySelector("img");
  viewer.querySelector("button").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (e) => {
    if (e.target === viewer) viewer.close();
  });
  document.querySelectorAll(".zoom").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      large.src = link.href;
      large.alt = link.closest("figure").querySelector("img").alt;
      viewer.showModal();
    });
  });
})();