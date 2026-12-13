(() => {
  const productPage = document.getElementById("demo") !== null;
  const { hash } = window.location;
  if (!productPage && ["#recursos", "#demo", "#demo-phone", "#como-funciona"].includes(hash)) {
    window.location.replace("Metria.html" + hash);
    return;
  }
  if (productPage && ["#produtos", "#equipe", "#equipe-metria"].includes(hash)) {
    window.location.replace(hash === "#produtos" ? "./#produtos" : "./#equipe");
    return;
  }

  const navigation = document.querySelector(".nav-links");
  const items = Array.from(
    navigation.querySelectorAll("a[href^='#']"),
    (link) => ({
      link,
      section: document.getElementById(link.hash.slice(1)),
    }),
  ).filter((item) => item.section);

  if (!items.length) return;

  const header = document.querySelector(".top");
  let scheduled = false;
  let activeLink;
  function updateCurrentSection() {
    const headerBottom = Math.max(0, header.getBoundingClientRect().bottom);
    const readingPosition = headerBottom + 24;
    let current = items[0].link;

    for (const item of items) {
      const top = item.section.getBoundingClientRect().top;

      if (top <= readingPosition) {
        current = item.link;
      }
    }

    const reachedBottom =
      window.scrollY > 0 &&
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 4;

    if (reachedBottom) {
      const visibleBottom = getComputedStyle(navigation).position === "fixed"
        ? navigation.getBoundingClientRect().top
        : window.innerHeight;
      const linkedItem = items.find(({ link, section }) => {
        const top = section.getBoundingClientRect().top;
        return link.hash === window.location.hash && top >= headerBottom && top < visibleBottom;
      });
      current = linkedItem?.link ?? items[items.length - 1].link;
    }

    if (activeLink !== current) {
      activeLink?.removeAttribute("aria-current");
      current.setAttribute("aria-current", "location");
      activeLink = current;
    }

    scheduled = false;
  }

  function scheduleUpdate() {
    if (scheduled) return;

    scheduled = true;
    requestAnimationFrame(updateCurrentSection);
  }

  window.addEventListener("scroll", scheduleUpdate, {
    passive: true,
  });

  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("pageshow", scheduleUpdate);
  window.addEventListener("hashchange", scheduleUpdate);

  function updateNavigationOffsets() {
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty("--header-offset", header.offsetHeight + "px");
    rootStyle.setProperty("--dock-offset", navigation.offsetHeight + "px");
    scheduleUpdate();
  }

  const navigationSize = new ResizeObserver(updateNavigationOffsets);
  navigationSize.observe(header);
  navigationSize.observe(navigation);
  updateNavigationOffsets();
})();
