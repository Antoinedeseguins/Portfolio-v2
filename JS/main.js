const siteBaseUrl = new URL(".", document.baseURI);
const useHashNavigation = ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname)
  || window.location.port !== "";
const siteBaseElement = document.querySelector("base") || document.head.appendChild(document.createElement("base"));
siteBaseElement.href = siteBaseUrl.href;

const projects = [
  { id: "aeon", folder: "aeonmustdie/img", video: "Assets/aeonmustdie/aeon.mp4", images: ["aeon1.webp", "aeon2.webp", "aeon3.webp", "aeon4.webp", "aeon5.webp", "aeon6.webp", "aeon7.webp", "aeon8.webp", "aeon9.webp", "aeon10.webp", "aeon11.webp", "aeon12.webp", "aeon13.webp", "aeon14.webp", "aeon15.webp", "aeon16.webp", "aeon17.webp", "aeon18.webp"] },
  { id: "age", folder: "ageofsigmar/img", video: "Assets/ageofsigmar/age.mp4", images: ["age1.webp", "age2.webp", "age3.webp", "age4.webp", "age5.webp", "age6.webp", "age7.webp", "age8.webp", "age9.webp", "age10.webp", "age11.webp"] },
  { id: "arup", folder: "arup/img", video: "Assets/arup/ARUP.mp4", videoPoster: "arup1-back.webp", images: ["arup1.webp", "arup2.webp", "arup3.webp", "arup4.webp", "arup5.webp"] },
  { id: "impact", folder: "impact/img", video: "Assets/impact/impact.mp4", images: ["impact1.webp", "impact2.webp", "impact3.webp", "impact4.webp", "impact5.webp", "impact6.webp", "impact7.webp", "impact8.webp", "impact9.webp", "impact10.webp", "impact11.webp", "impact12.webp", "impact13.webp"] },
  { id: "necromunda", folder: "necromunda/img", video: "Assets/necromunda/necro.mp4", images: ["necro1.webp", "necro2.webp", "necro3.webp", "necro4.webp", "necro5.webp", "necro6.webp", "necro7.webp", "necro8.webp", "necro9.webp", "necro10.webp", "necro11.webp", "necro12.webp", "necro13.webp", "necro14.webp", "necro15.webp", "necro16.webp", "necro17.webp", "necro18.webp", "necro19.webp", "necro20.webp", "necro21.webp", "necro22.webp", "necro23.webp", "necro24.webp", "necro25.webp", "necro26.webp"] },
  { id: "proteo", folder: "proteo/img", images: ["proteo1.webp", "proteo2.webp", "proteo3.webp", "proteo4.webp", "proteo5.webp", "proteo6.webp", "proteo7.webp", "proteo8.webp", "proteo9.webp"] },
  { id: "source", folder: "source/img", video: "Assets/source/source.mp4", images: ["source1.webp", "source2.webp", "source3.webp", "source4.webp", "source5.webp", "source6.webp", "source7.webp", "source8.webp", "source9.webp"] },
  { id: "spaceage", folder: "spaceageracer/img", video: "Assets/spaceageracer/spaceage.mp4", images: ["spaceage1.webp", "spaceage2.webp", "spaceage3.webp", "spaceage4.webp", "spaceage5.webp", "spaceage6.webp", "spaceage7.webp", "spaceage8.webp", "spaceage9.webp"] },
  { id: "vahana", folder: "vahana/img", images: ["vahana1.webp", "vahana2.webp", "vahana3.webp"] },
];
const primaryProjectOrder = ["spaceage", "aeon", "age", "necromunda", "impact", "source", "proteo", "vahana", "arup"];
// WebP copies, 900px wide, of the original PNGs kept beside them (1 MB each).
const transparentDockLogos = {
  spaceage: "Assets/spaceageracer/spaceage-logo.webp",
  aeon: "Assets/aeonmustdie/aeon-logo.webp",
  age: "Assets/ageofsigmar/age-logo.webp",
  necromunda: "Assets/necromunda/necro-logo.webp",
  arup: "Assets/arup/arup-logo.webp",
  impact: "Assets/impact/impact-logo.webp",
  source: "Assets/source/source-logo.webp",
  proteo: "Assets/proteo/proteo-logo.webp",
  vahana: "Assets/vahana/vahana-logo.webp",
};
const aboutMedia = { id: "about" };
function projectSlug(title) {
  const slug = title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "");
  return { "Necromunda-Underhive-Wars": "Necromunda", "Age-of-Sigmar-Storm-Ground": "Age-of-Sigmar" }[slug] || slug;
}

// Each page the visitor opens is a step in the browser's history, so Back (a phone's above all) returns to the one
// before instead of leaving the site. The page the address already leads to (the first one, or one reached through Back
// or Forward) has its step: its address is only tidied up.
function updatePageUrl(page) {
  const opensStep = (projectFromUrl() || aboutMedia) !== page;
  const url = new URL(siteBaseUrl);
  if (page !== aboutMedia) {
    if (useHashNavigation) url.hash = projectSlug(page.title);
    else url.pathname = new URL(projectSlug(page.title), siteBaseUrl).pathname;
  }
  history[opensStep ? "pushState" : "replaceState"](null, "", `${url.pathname}${url.search}${url.hash}`);
  updatePageMeta(page);
}

// Each project gets its own title, description and canonical address, so search engines index it as a page of its own
// rather than as a copy of the home page. The home page keeps the ones written in index.html.
const pageDescription = document.querySelector('meta[name="description"]');
const pageCanonical = document.querySelector('link[rel="canonical"]');
const homeMeta = { title: document.title, description: pageDescription.content, canonical: pageCanonical.href };
function updatePageMeta(page) {
  if (page === aboutMedia) {
    document.title = homeMeta.title;
    pageDescription.content = homeMeta.description;
    pageCanonical.href = homeMeta.canonical;
    return;
  }
  document.title = `${page.title} | Antoine de Seguins`;
  pageDescription.content = `${page.title}, ${page.context}. Work by Antoine de Seguins, Game Designer & QA Analyst: ${page.tags.join(", ")}.`;
  pageCanonical.href = new URL(projectSlug(page.title), homeMeta.canonical).href;
}

function projectFromUrl() {
  const name = window.location.hash.slice(1) || decodeURIComponent(window.location.pathname.replace(/\/$/, "").split("/").pop());
  return projects.find((project) => project.id === name || projectSlug(project.title).toLowerCase() === name.toLowerCase());
}
const dockLogoBounds = {
  aeon: [91, 179, 1651, 620],
  age: [0, 134, 1773, 619],
  arup: [43, 224, 1688, 458],
  impact: [62, 112, 1682, 666],
  necromunda: [12, 200, 1750, 499],
  proteo: [42, 137, 1690, 586],
  source: [49, 103, 1689, 671],
  vahana: [24, 152, 1726, 583],
};
const orderedProjects = [
  ...primaryProjectOrder.map((id) => projects.find((project) => project.id === id)),
  ...projects.filter((project) => !primaryProjectOrder.includes(project.id)),
];

const projectView = document.querySelector("#project-view");
const topline = document.querySelector(".topline");
const projectRail = document.querySelector("#project-rail");
const aboutLink = document.querySelector("#about-link");
const resumeLink = document.querySelector(".resume-link");
resumeLink.addEventListener("click", () => {
  if (resumeLink.getAttribute("aria-disabled") === "true") return;
  // Restart the drop even when clicked again mid-animation.
  resumeLink.classList.remove("is-downloading");
  void resumeLink.offsetWidth;
  resumeLink.classList.add("is-downloading");
});
resumeLink.addEventListener("animationend", () => resumeLink.classList.remove("is-downloading"));

// One pixel of the screen in CSS pixels, for what has to fall on whole ones whatever the browser's zoom (the section
// markers, see --ring-size in the CSS). Zooming, or moving the window to another screen, changes it.
function measureDevicePixel() {
  document.documentElement.style.setProperty("--device-pixel", `${1 / (window.devicePixelRatio || 1)}px`);
}
measureDevicePixel();
window.addEventListener("resize", measureDevicePixel);
document.querySelector(".project-dock").addEventListener("contextmenu", (event) => {
  if (event.target instanceof Element && event.target.closest(".project-link img, svg.dock-logo, .about-preview")) {
    event.preventDefault();
  }
});
const pageArrows = document.querySelector("#page-arrows");
const previousProjectButton = document.querySelector("#previous-project");
const nextProjectButton = document.querySelector("#next-project");
let activeProjectId = "spaceage";
let activeImageIndex = 0;
let pageDrag = null;
let mediaDragActive = false;
// The picture shown full screen (openMediaLightbox).
let mediaLightbox = null;
let pendingHeroDirection = null;
let pendingHeroIndex = null;
// Once the visitor takes control of the media (thumbnail, arrows, swipe...), the 7 s slideshow stops until the next
// project. A video that ends still moves on to the next media.
let mediaAutoplayStopped = false;

function imagePath(project, imageName) {
  return `Assets/${project.folder}/${imageName}`;
}

// Gallery thumbnails use 480px copies from each img/thumbs folder instead of the full images.
function thumbPath(project, imageName) {
  return `Assets/${project.folder}/thumbs/${imageName.replace(/\.[^.]+$/, "")}.webp`;
}

// Thumbnails fade in once fully loaded rather than painting in piece by piece;
// a missing thumbnail falls back to its full-size image.
document.addEventListener("load", (event) => {
  if (event.target instanceof HTMLImageElement && event.target.closest(".gallery-thumb")) event.target.classList.add("is-loaded");
}, true);
document.addEventListener("error", (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.closest(".gallery-thumb")) return;
  if (image.dataset.full) {
    image.src = image.dataset.full;
    delete image.dataset.full;
  } else image.classList.add("is-loaded");
}, true);

function videoPoster(project) {
  return imagePath(project, project.videoPoster || project.images[0]);
}

function adjacentMediaIndex(project, currentIndex, direction) {
  const indices = project.images.map((_, index) => index);
  if (project.video) indices[0] = -1;
  if (project.id === "spaceage") indices.splice(1, 0, -2);
  const position = indices.indexOf(currentIndex);
  return indices[(position + direction + indices.length) % indices.length];
}

function mediaPreview(project, index) {
  if (index === -2 && project.id === "spaceage") return "Assets/spaceageracer/img/viewer-poster.webp";
  return index === -1 ? videoPoster(project) : imagePath(project, project.images[index]);
}

function renderHeroMarkup(project, imageIndex) {
  const touch = window.matchMedia("(hover: none)").matches;
  if (project.id === "spaceage" && imageIndex === -2) return `
    <div class="hero-frame controller-frame">
      <div class="controller-viewer">
        <img class="controller-poster" src="Assets/spaceageracer/img/viewer-poster.webp" alt="Space Age Racer dual-lever controller" />
        <canvas class="controller-canvas" aria-label="3D controller: drag to rotate, scroll to zoom"></canvas>
        <div class="controller-overlay">
          <svg class="controller-detail-connector" aria-hidden="true" style="display:none"><path/></svg>
          <div class="controller-hotspots" role="group" aria-label="Explore controller components">
            <button class="controller-hotspot" type="button" data-hotspot="left" aria-label="About the left lever" aria-pressed="false" aria-controls="controller-detail" hidden></button>
            <button class="controller-hotspot" type="button" data-hotspot="right" aria-label="About the right lever" aria-pressed="false" aria-controls="controller-detail" hidden></button>
            <button class="controller-hotspot" type="button" data-hotspot="boost" aria-label="About the boost button" aria-pressed="false" aria-controls="controller-detail" hidden></button>
            <button class="controller-hotspot" type="button" data-hotspot="body" aria-label="Remove front cover" aria-pressed="false" aria-controls="controller-detail" hidden></button>
            <button class="controller-hotspot" type="button" data-hotspot="potentiometers" aria-label="About the left potentiometer" aria-pressed="false" aria-controls="controller-detail" hidden></button>
            <button class="controller-hotspot" type="button" data-hotspot="potentiometerRight" aria-label="About the right potentiometer" aria-pressed="false" aria-controls="controller-detail" hidden></button>
          </div>
          <aside class="controller-detail" id="controller-detail" aria-label="Selected component" hidden>
            <div class="controller-detail-copy" aria-live="polite" aria-atomic="true"><h3></h3><p></p></div>
          </aside>
          <button class="controller-caption" type="button" aria-expanded="false" hidden><span class="controller-caption-head"><span class="controller-caption-name"></span><svg class="controller-caption-icon" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 1v8M1 5h8"/></svg></span><span class="controller-caption-text"></span></button>
          <div class="controller-gesture" aria-hidden="true">
            <span class="controller-gesture-item">${touch ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="m18 8 4 4-4 4M2 12h20M6 8l-4 4 4 4"/></svg>` : `<svg viewBox="0 0 24 28" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="24" rx="7"/><path d="M5 11h14M12 2v9M12 5v3"/></svg>`}<span><strong>Drag</strong><span>to rotate</span></span></span>
            <span class="controller-gesture-item">${touch ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M22 14a8 8 0 0 1-8 8M18 11v-1a2 2 0 0 0-4 0M14 10V9a2 2 0 0 0-4 0v1M10 9.5V4a2 2 0 0 0-4 0v10M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>` : `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="m10 10 3 15 3-6 6-3-12-6Z M10 2v3M2 10h3M4 4l2 2M16 4l-2 2M4 16l2-2"/></svg>`}<span><strong>${touch ? "Tap" : "Click"} a point</strong><span>to explore</span></span></span>
          </div>
          <div class="controller-view-actions">            <button type="button" data-viewer-action="reset" aria-label="Reset controller view" title="Reset view"><svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M4 8a6 6 0 1 1 .5 5M4 3v5h5"/></svg></button>          </div>
        </div>
        <p class="controller-error" hidden>The 3D viewer is not available in this browser.</p>
      </div>
      <button class="hero-arrow" type="button" data-media-direction="-1" aria-label="Previous media"><span aria-hidden="true">‹</span></button>
      <button class="hero-arrow" type="button" data-media-direction="1" aria-label="Next media"><span aria-hidden="true">›</span></button>
    </div>`;
  const media = imageIndex === -1 && project.video
    ? `<video class="hero-image" src="${project.video}" poster="${videoPoster(project)}" muted playsinline controlslist="nodownload" preload="metadata" aria-label="${project.title} video"></video><img class="hero-video-fallback" hidden src="${videoPoster(project)}" alt="" aria-hidden="true" fetchpriority="high" />`
    : `<img class="hero-image" src="${imagePath(project, project.images[imageIndex])}" alt="${project.title}, image ${imageIndex + 1}" fetchpriority="high" />`;
  // Pictures get a full screen button on phones and tablets (shown by the CSS only there); videos have their own, in
  // their controls.
  const fullscreenButton = imageIndex === -1 && project.video ? "" : `
    <button class="hero-fullscreen" type="button" aria-label="View full screen"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8V3.5H8M12 3.5h4.5V8M16.5 12v4.5H12M8 16.5H3.5V12"/></svg></button>`;
  return `<div class="hero-frame">
    <div class="hero-track">${media}</div>
    <button class="hero-arrow" type="button" data-media-direction="-1" aria-label="Previous media"><span aria-hidden="true">‹</span></button>
    <button class="hero-arrow" type="button" data-media-direction="1" aria-label="Next media"><span aria-hidden="true">›</span></button>${fullscreenButton}
  </div>`;
}

function enableGalleryDrag(gallery, initialScrollLeft = 0) {
  if (!gallery) return;
  const dragSensitivity = 1;
  const momentumSensitivity = .8;
  const momentumFriction = gallery === projectRail ? .002 : .0025;
  const maxMomentumDuration = gallery === projectRail ? 2600 : 2200;
  let drag = null;
  let suppressClick = false;
  let momentumFrame = null;
  let snapFrame = null;
  let settleTimer = null;
  let scrollDirection = 0;
  let nativeScrollActive = false;
  const supportsScrollEnd = "onscrollend" in gallery;
  const originals = [...gallery.children];
  if (!originals.length) return;
  while (gallery.children.length < 6) {
    originals.forEach((thumbnail) => gallery.append(thumbnail.cloneNode(true)));
  }
  const cycle = [...gallery.children];
  const makeCopies = () => {
    const fragment = document.createDocumentFragment();
    cycle.forEach((thumbnail) => {
      const copy = thumbnail.cloneNode(true);
      copy.removeAttribute("id");
      copy.tabIndex = -1;
      fragment.append(copy);
    });
    return fragment;
  };
  gallery.prepend(makeCopies());
  gallery.append(makeCopies());
  const cycleWidth = () => gallery.children[cycle.length].getBoundingClientRect().left - gallery.firstElementChild.getBoundingClientRect().left;
  const canScroll = () => {
    if (gallery !== projectRail) return true;
    const styles = getComputedStyle(gallery);
    const availableWidth = gallery.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
    const contentWidth = cycle[cycle.length - 1].getBoundingClientRect().right - cycle[0].getBoundingClientRect().left;
    const overflows = contentWidth > availableWidth + 1;
    gallery.classList.toggle("is-static", !overflows);
    return overflows;
  };
  const wrapScroll = (position = gallery.scrollLeft) => {
    const width = cycleWidth();
    if (width <= 0) return;
    if (!canScroll()) {
      if (Math.abs(gallery.scrollLeft - width) > .1) gallery.scrollLeft = width;
      return;
    }
    const wrapped = width + ((position - width) % width + width) % width;
    if (drag) drag.scrollLeft += wrapped - position;
    if (Math.abs(gallery.scrollLeft - wrapped) > .1) gallery.scrollLeft = wrapped;
  };
  wrapScroll(initialScrollLeft);
  let lastScrollLeft = gallery.scrollLeft;
  gallery.addEventListener("scroll", () => {
    wrapScroll();
    const width = cycleWidth();
    let delta = gallery.scrollLeft - lastScrollLeft;
    if (width > 0) delta -= Math.round(delta / width) * width;
    if (Math.abs(delta) > .5) scrollDirection = Math.sign(delta);
    lastScrollLeft = gallery.scrollLeft;
    window.clearTimeout(settleTimer);
    settleTimer = null;
    if (!nativeScrollActive || supportsScrollEnd || drag || momentumFrame !== null || snapFrame !== null) return;
    settleTimer = window.setTimeout(() => {
      settleTimer = null;
      if (!nativeScrollActive || drag || momentumFrame !== null || snapFrame !== null) return;
      nativeScrollActive = false;
      snapToProject(scrollDirection);
    }, 240);
  }, { passive: true });
  gallery.addEventListener("scrollend", () => {
    if (!nativeScrollActive || drag || momentumFrame !== null || snapFrame !== null) return;
    nativeScrollActive = false;
    snapToProject(scrollDirection);
  });
  let previousWidth = cycleWidth();
  let previousRoom = gallery.clientWidth;
  const resizeObserver = new ResizeObserver(() => {
    const width = cycleWidth();
    canScroll();
    if (previousWidth > 0 && width > 0 && width !== previousWidth) {
      wrapScroll(gallery.scrollLeft / previousWidth * width);
    } else if (gallery === projectRail && snapFrame === null && gallery.clientWidth !== previousRoom) {
      // The dock narrows or widens around its logos (phones on their side): they stay where they are on screen.
      wrapScroll(gallery.scrollLeft + (previousRoom - gallery.clientWidth) / 2);
    }
    previousWidth = width;
    previousRoom = gallery.clientWidth;
  });
  resizeObserver.observe(gallery);
  const stopMomentum = () => {
    window.clearTimeout(settleTimer);
    settleTimer = null;
    if (momentumFrame !== null) cancelAnimationFrame(momentumFrame);
    if (snapFrame !== null) cancelAnimationFrame(snapFrame);
    momentumFrame = null;
    snapFrame = null;
    gallery.classList.remove("is-coasting");
  };
  gallery.addEventListener("gallery-reveal", (event) => {
    const bounds = gallery.getBoundingClientRect();
    const matches = [...gallery.querySelectorAll(".gallery-thumb")]
      .filter((thumbnail) => Number(thumbnail.dataset.image) === event.detail.imageIndex);
    if (!matches.length || bounds.width <= 0) return;
    const step = cycleWidth() / cycle.length;
    const previousThumbnail = [...gallery.querySelectorAll(".gallery-thumb")].find((thumbnail) => {
      if (Number(thumbnail.dataset.image) !== event.detail.previousImageIndex) return false;
      const rect = thumbnail.getBoundingClientRect();
      return Math.abs(rect.left - bounds.left - 4 * step) < 2;
    });
    const nextPageThumbnail = event.detail.direction === 1 && previousThumbnail
      ? matches.find((thumbnail) => Math.abs(thumbnail.getBoundingClientRect().left - previousThumbnail.getBoundingClientRect().left - step) < 2)
      : null;
    // Choose the closest copy in the looping gallery and move only as far as needed.
    const offsets = matches.map((thumbnail) => {
      const rect = thumbnail.getBoundingClientRect();
      if (rect.left < bounds.left) return rect.left - bounds.left;
      if (rect.right > bounds.right) return rect.right - bounds.right;
      return 0;
    });
    const offset = nextPageThumbnail
      ? nextPageThumbnail.getBoundingClientRect().left - bounds.left
      : offsets.reduce((closest, value) => Math.abs(value) < Math.abs(closest) ? value : closest);
    if (Math.abs(offset) < 1) return;
    stopMomentum();
    nativeScrollActive = false;
    const start = gallery.scrollLeft;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      wrapScroll(start + offset);
      return;
    }
    const duration = event.detail.automatic ? 1800 : 900;
    const startedAt = performance.now();
    gallery.classList.add("is-coasting");
    const tick = (now) => {
      if (!gallery.isConnected) {
        stopMomentum();
        return;
      }
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = progress * progress * progress * (progress * (progress * 6 - 15) + 10);
      wrapScroll(start + offset * eased);
      if (progress === 1) {
        stopMomentum();
        return;
      }
      snapFrame = requestAnimationFrame(tick);
    };
    snapFrame = requestAnimationFrame(tick);
  });
  const snapToProject = (direction) => {
    if (!gallery.isConnected) return;
    stopMomentum();
    const step = cycleWidth() / cycle.length;
    if (step <= 0) return;
    const start = gallery.scrollLeft;
    const nearest = Math.round(start / step) * step;
    if (Math.abs(nearest - start) < 1) {
      wrapScroll(nearest);
      return;
    }
    const target = (direction > 0 ? Math.ceil(start / step) : direction < 0 ? Math.floor(start / step) : Math.round(start / step)) * step;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      wrapScroll(target);
      return;
    }
    const startedAt = performance.now();
    gallery.classList.add("is-coasting");
    const tick = (now) => {
      const progress = Math.min((now - startedAt) / 600, 1);
      const eased = progress * progress * progress * (progress * (progress * 6 - 15) + 10);
      wrapScroll(start + (target - start) * eased);
      if (progress === 1 || !gallery.isConnected) {
        snapFrame = null;
        gallery.classList.remove("is-coasting");
        return;
      }
      snapFrame = requestAnimationFrame(tick);
    };
    snapFrame = requestAnimationFrame(tick);
  };
  const startMomentum = (velocity, durationScale = 1) => {
    stopMomentum();
    if (Math.abs(velocity) < .08 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      snapToProject(Math.sign(velocity));
      return;
    }
    gallery.classList.add("is-coasting");
    const step = cycleWidth() / cycle.length;
    if (step <= 0) {
      stopMomentum();
      return;
    }
    const start = gallery.scrollLeft;
    const projected = start + velocity / momentumFriction;
    const target = (velocity > 0 ? Math.ceil(projected / step) : Math.floor(projected / step)) * step;
    const distance = target - start;
    // Fold alignment into the slowdown rather than adding a second movement.
    const duration = Math.min(maxMomentumDuration, 3 * Math.abs(distance / velocity)) * durationScale;
    const startedAt = performance.now();
    const tick = (now) => {
      if (!gallery.isConnected) {
        stopMomentum();
        return;
      }
      const progress = Math.min((now - startedAt) / duration, 1);
      wrapScroll(start + distance * (1 - (1 - progress) ** 3));
      if (progress === 1) {
        stopMomentum();
        return;
      }
      momentumFrame = requestAnimationFrame(tick);
    };
    momentumFrame = requestAnimationFrame(tick);
  };
  // Glides the copy of an item nearest the middle (detail.selector) to the middle of the strip, when the strip scrolls.
  gallery.addEventListener("gallery-center", (event) => {
    if (!canScroll() || !gallery.isConnected) return;
    const bounds = gallery.getBoundingClientRect();
    const middle = bounds.left + bounds.width / 2;
    const offset = [...gallery.querySelectorAll(event.detail.selector)]
      .map((item) => { const rect = item.getBoundingClientRect(); return rect.left + rect.width / 2 - middle; })
      .reduce((closest, value) => Math.abs(value) < Math.abs(closest) ? value : closest, Infinity);
    if (!Number.isFinite(offset) || Math.abs(offset) < 1) return;
    stopMomentum();
    nativeScrollActive = false;
    const start = gallery.scrollLeft;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      wrapScroll(start + offset);
      return;
    }
    const startedAt = performance.now();
    gallery.classList.add("is-coasting");
    const tick = (now) => {
      if (!gallery.isConnected) {
        stopMomentum();
        return;
      }
      const progress = Math.min((now - startedAt) / 700, 1);
      const eased = progress * progress * progress * (progress * (progress * 6 - 15) + 10);
      // The strip itself may be narrowing on the way (see the ResizeObserver above): its middle is what counts.
      wrapScroll(start + offset * eased + (bounds.width - gallery.clientWidth) / 2);
      if (progress === 1) {
        stopMomentum();
        return;
      }
      snapFrame = requestAnimationFrame(tick);
    };
    snapFrame = requestAnimationFrame(tick);
  });
  gallery.addEventListener("gallery-dispose", () => {
    stopMomentum();
    resizeObserver.disconnect();
  });
  gallery.addEventListener("gallery-nudge", (event) => {
    if (!canScroll()) return;
    stopMomentum();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      wrapScroll(gallery.scrollLeft + event.detail.direction * 120);
      snapToProject(event.detail.direction);
      return;
    }
    startMomentum(event.detail.direction * 1.4);
  });
  gallery.addEventListener("dragstart", (event) => event.preventDefault());
  gallery.addEventListener("wheel", (event) => {
    if (!canScroll()) {
      if (event.deltaX) event.preventDefault();
      return;
    }
    stopMomentum();
    nativeScrollActive = true;
  }, { passive: false });
  gallery.addEventListener("pointerdown", (event) => {
    if (!canScroll()) return;
    if (event.pointerType !== "mouse") {
      stopMomentum();
      nativeScrollActive = true;
      return;
    }
    if (event.button !== 0) return;
    const interruptedScroll = momentumFrame !== null || snapFrame !== null || nativeScrollActive;
    stopMomentum();
    nativeScrollActive = false;
    suppressClick = false;
    drag = { pointerId: event.pointerId, startX: event.clientX, scrollLeft: gallery.scrollLeft, moved: false, interruptedScroll, lastX: event.clientX, lastTime: performance.now(), velocity: 0, direction: 0 };
  });
  gallery.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const delta = event.clientX - drag.startX;
    const now = performance.now();
    if (Math.abs(drag.lastX - event.clientX) > .1) drag.direction = Math.sign(drag.lastX - event.clientX);
    const elapsed = now - drag.lastTime;
    if (elapsed > 0) {
      const speed = (drag.lastX - event.clientX) / elapsed * momentumSensitivity;
      drag.velocity = Math.max(-4, Math.min(4, drag.velocity * .25 + speed * .75));
      drag.lastX = event.clientX;
      drag.lastTime = now;
    }
    if (!drag.moved && Math.abs(delta) < 7) return;
    if (!drag.moved) {
      drag.moved = true;
      gallery.classList.add("is-dragging");
      gallery.setPointerCapture(event.pointerId);
    }
    wrapScroll(drag.scrollLeft - delta * dragSensitivity);
    event.preventDefault();
  });
  const finishDrag = (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const releasedDrag = drag;
    suppressClick = drag.moved;
    drag = null;
    if (releasedDrag.moved && event.type === "pointerup" && performance.now() - releasedDrag.lastTime < 100) {
      if (Math.abs(releasedDrag.velocity) < .08) snapToProject(releasedDrag.direction);
      else startMomentum(releasedDrag.velocity, 1.25);
    } else if (releasedDrag.moved) {
      snapToProject(releasedDrag.direction);
    } else if (releasedDrag.interruptedScroll) {
      snapToProject(0);
    }
    gallery.classList.remove("is-dragging");
    if (gallery.hasPointerCapture(event.pointerId)) gallery.releasePointerCapture(event.pointerId);
    window.setTimeout(() => { suppressClick = false; }, 0);
  };
  gallery.addEventListener("pointerup", finishDrag);
  gallery.addEventListener("pointercancel", finishDrag);
  gallery.addEventListener("lostpointercapture", finishDrag);
  gallery.addEventListener("pointerleave", (event) => {
    if (drag && !drag.moved) finishDrag(event);
  });
  gallery.addEventListener("click", (event) => {
    if (!suppressClick) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);
}

function projectNavigationDirection(project, clickedThumbnail = null) {
  if (clickedThumbnail) {
    const railBounds = projectRail.getBoundingClientRect();
    const railCenter = railBounds.left + railBounds.width / 2;
    const centerOf = (element) => {
      const bounds = element.getBoundingClientRect();
      return bounds.left + bounds.width / 2;
    };
    const activeCenters = [...projectRail.querySelectorAll('.project-link[aria-current="page"]')].map(centerOf);
    const reference = aboutLink.getAttribute("aria-pressed") === "true"
      ? centerOf(aboutLink)
      : activeCenters.reduce((nearest, center) => Math.abs(center - railCenter) < Math.abs(nearest - railCenter) ? center : nearest, activeCenters[0] ?? railCenter);
    return centerOf(clickedThumbnail) < reference ? -1 : 1;
  }
  const currentIndex = aboutLink.getAttribute("aria-pressed") === "true"
    ? -1
    : orderedProjects.findIndex((item) => item.id === activeProjectId);
  return orderedProjects.indexOf(project) < currentIndex ? -1 : 1;
}

function renderDockImage(project) {
  const src = transparentDockLogos[project.id] || `Assets/${project.folder.replace(/\/img$/, "")}/${project.id}-logo.webp`;
  const bounds = dockLogoBounds[project.id];
  if (bounds) {
    return `<svg class="dock-logo" viewBox="${bounds.join(" ")}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"><image href="${src}" width="1774" height="887" /></svg>`;
  }
  const image = `<img class="${transparentDockLogos[project.id] ? "dock-logo" : ""}" src="${src}" data-fallback="${imagePath(project, project.images[0])}" alt="" loading="lazy" />`;
  return image;
}

function renderProjectRail() {
  projectRail.style.setProperty("--visible-project-count", Math.min(9, orderedProjects.length));
  projectRail.innerHTML = orderedProjects.map((project) => `
    <button class="project-link" type="button" data-project="${project.id}" aria-label="Open ${project.title}" aria-current="${project.id === activeProjectId ? "page" : "false"}">
      ${renderDockImage(project)}
    </button>
  `).join("");
  enableGalleryDrag(projectRail);
}

function setAboutSelected(selected) {
  document.body.classList.toggle("is-about-page", selected);
  aboutLink.setAttribute("aria-pressed", String(selected));
  aboutLink.setAttribute("aria-current", selected ? "page" : "false");
}

projectRail.addEventListener("error", (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.dataset.fallback) return;
  const fallback = image.dataset.fallback;
  delete image.dataset.fallback;
  image.classList.remove("dock-logo");
  image.src = fallback;
}, true);

let finishActivePageTransition = null;
// When the last page change finished sliding in (see stepToAdjacentPage).
let pageSettledAt = -Infinity;
let pendingPagePreview = null;

// The home page's arrival animation, on the first load only. index.html's head script puts has-intro on <html> before
// the first paint, which keeps the page hidden (see the "Arrival animation" CSS) until playIntro starts it: once the page
// is rendered and its fonts and desk picture are ready, so nothing pops in mid-way. The desk room is built only once it
// is over, so its set-up can't stall it. Leaving the page cuts it short: everything jumps to its place.
const pageRoot = document.documentElement;
let resolveIntro;
const introDone = new Promise(resolve => { resolveIntro = resolve; });
if (!pageRoot.classList.contains("has-intro")) resolveIntro();

function endIntro() {
  pageRoot.classList.remove("has-intro", "intro-play");
  resolveIntro();
}

async function playIntro(page) {
  // Laying the page out starts its font downloads.
  void page.offsetWidth;
  await Promise.race([
    Promise.all([document.fonts.ready, page.querySelector(".about-room-poster")?.decode().catch(() => {})]),
    new Promise(resolve => window.setTimeout(resolve, 800)),
  ]);
  if (!pageRoot.classList.contains("has-intro") || !page.isConnected) return endIntro();
  pageRoot.classList.add("intro-play");
  await Promise.allSettled(document.getAnimations()
    .filter(animation => animation.animationName?.startsWith("intro-"))
    .map(animation => animation.finished));
  endIntro();
}

// The top line scrolls away with the page. When the page is changed from further down, the next one, which opens at its
// top, brings its own copy of the line, and the leaving page takes away what still shows of it; the real line waits,
// hidden, until the change is over. From the top of a page, the line stays still.
function carryTopline(page, restingTop) {
  if (page.querySelector(":scope > .page-topline")) return;
  pageRoot.classList.add("is-topline-carried");
  // Phones on their side: its width depends on the page.
  const wasProject = document.body.classList.contains("is-project-page");
  document.body.classList.toggle("is-project-page", page.classList.contains("project-layout"));
  const bounds = topline.getBoundingClientRect();
  document.body.classList.toggle("is-project-page", wasProject);
  const viewBounds = projectView.getBoundingClientRect();
  const copy = topline.cloneNode(true);
  copy.classList.add("page-topline");
  copy.setAttribute("aria-hidden", "true");
  copy.setAttribute("inert", "");
  copy.style.top = `${bounds.top - viewBounds.top - restingTop}px`;
  copy.style.left = `${bounds.left - viewBounds.left}px`;
  copy.style.width = `${bounds.width}px`;
  page.append(copy);
}

function releaseTopline() {
  projectView.querySelectorAll(".page-topline").forEach((copy) => copy.remove());
  pageRoot.classList.remove("is-topline-carried");
}

// Where a page sits in the view.
const topInView = (page) => page.getBoundingClientRect().top - projectView.getBoundingClientRect().top;

function replaceProjectView(markup, navigationDirection, animateTransition) {
  if (projectView.firstElementChild) endIntro();
  // Its history step is left alone: the page change may have just added its own.
  closeMediaLightbox(true);
  finishActivePageTransition?.();
  if (pageDrag) {
    const pointerId = pageDrag.pointerId;
    pageDrag = null;
    projectView.classList.remove("is-pointer-dragging");
    if (pointerId !== undefined && projectView.hasPointerCapture(pointerId)) projectView.releasePointerCapture(pointerId);
  }
  pendingHeroDirection = null;
  pendingHeroIndex = null;
  // A page opens at its top: where pages are taller than the screen (phones, tablets), the next one would otherwise
  // open wherever the last one was scrolled to, mid-text.
  const scrolledBy = window.scrollY;
  if (scrolledBy > 0) window.scrollTo({ top: 0, behavior: "instant" });
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const outgoingPage = animateTransition && !reducedMotion ? projectView.firstElementChild : null;
  const carriesTopline = outgoingPage && (scrolledBy > 0 || pageRoot.classList.contains("is-topline-carried"));
  if (carriesTopline) carryTopline(outgoingPage, topInView(outgoingPage));
  if (outgoingPage) {
    // Preserve the grid position before switching to absolute positioning.
    // Recentring with percentages can shift at fractional browser zoom levels.
    // Raised by the scroll just undone, it leaves from where it was on screen.
    const bounds = outgoingPage.getBoundingClientRect();
    const viewBounds = projectView.getBoundingClientRect();
    outgoingPage.style.setProperty("--page-outgoing-top", `${bounds.top - viewBounds.top - scrolledBy}px`);
    outgoingPage.style.width = `${bounds.width}px`;
  }
  projectView.querySelectorAll("video").forEach((video) => {
    video.controls = false;
    video.pause();
  });
  [...projectView.children].forEach(page => page.dispatchEvent(new CustomEvent("page-dispose", {
    detail: { preserveVisual: animateTransition && !reducedMotion },
  })));
  projectView.querySelectorAll(".hero-frame, .toy-widget").forEach((frame) => frame.dispatchEvent(new CustomEvent("hero-dispose", {
    detail: { preserveVisual: animateTransition && !reducedMotion },
  })));
  projectView.querySelectorAll(".gallery").forEach((gallery) => gallery.dispatchEvent(new Event("gallery-dispose")));
  const outgoingScrollPositions = outgoingPage
    ? [...outgoingPage.querySelectorAll(".gallery")].map((gallery) => [gallery, gallery.scrollLeft])
    : [];
  projectView.dataset.navigationDirection = navigationDirection < 0 ? "previous" : "next";
  const preview = pendingPagePreview;
  pendingPagePreview = null;
  const template = document.createElement("template");
  if (!preview) template.innerHTML = markup;
  const incomingPage = preview || template.content.firstElementChild;
  incomingPage.classList.remove("page-drag-preview", "page-returning");
  incomingPage.removeAttribute("aria-hidden");
  incomingPage.removeAttribute("inert");
  incomingPage.style.removeProperty("translate");
  incomingPage.style.removeProperty("--page-preview-top");
  if (preview) {
    incomingPage.querySelectorAll("video").forEach((video) => {
      video.controls = false;
      video.autoplay = false;
    });
  }
  const dragOffset = parseFloat(outgoingPage?.style.getPropertyValue("--drag-offset")) || 0;
  incomingPage.style.setProperty("--page-entry-offset", `${navigationDirection * window.innerWidth + dragOffset}px`);
  if (preview) {
    // Keep the already displayed media mounted throughout the handoff.
    [...projectView.children].forEach((page) => {
      if (page !== incomingPage && page !== outgoingPage) page.remove();
    });
    if (outgoingPage) projectView.append(outgoingPage);
    else [...projectView.children].forEach((page) => { if (page !== incomingPage) page.remove(); });
  } else {
    projectView.replaceChildren(incomingPage, ...(outgoingPage ? [outgoingPage] : []));
  }
  // The top line and the dock take the page's width on phones on their side. Set once the leaving page is marked as such,
  // below, so that they follow the slide.
  const alignFrame = () => document.body.classList.toggle("is-project-page", incomingPage.classList.contains("project-layout"));
  if (!outgoingPage) {
    releaseTopline();
    alignFrame();
    return;
  }
  incomingPage.classList.add("page-entering");
  previousProjectButton.disabled = true;
  nextProjectButton.disabled = true;

  outgoingPage.classList.remove("page-entering", "page-outgoing");
  outgoingPage.classList.add("page-outgoing");
  alignFrame();
  if (carriesTopline) carryTopline(incomingPage, topInView(incomingPage));
  outgoingPage.setAttribute("aria-hidden", "true");
  outgoingPage.setAttribute("inert", "");
  outgoingPage.querySelectorAll("video").forEach((video) => video.removeAttribute("autoplay"));
  outgoingScrollPositions.forEach(([gallery, scrollLeft]) => { gallery.scrollLeft = scrollLeft; });
  let transitionFinished = false;
  let transitionTimer;
  // Cut short by the next page change, the incoming page is about to leave: it isn't told it has settled.
  const finishTransition = (interrupted = false) => {
    if (transitionFinished) return;
    transitionFinished = true;
    window.clearTimeout(transitionTimer);
    outgoingPage.remove();
    releaseTopline();
    outgoingPage.dispatchEvent(new Event("page-dispose"));
    outgoingPage.querySelectorAll(".hero-frame, .toy-widget").forEach((frame) => frame.dispatchEvent(new Event("hero-dispose")));
    incomingPage.classList.remove("page-entering");
    finishActivePageTransition = null;
    pageSettledAt = performance.now();
    if (incomingPage === projectView.firstElementChild) {
      previousProjectButton.disabled = false;
      nextProjectButton.disabled = false;
      incomingPage.querySelectorAll(".hero-frame, .toy-widget").forEach((frame) => frame.dispatchEvent(new Event("hero-ready")));
      if (!interrupted) incomingPage.dispatchEvent(new Event("page-ready"));
    }
  };
  outgoingPage.addEventListener("animationend", (event) => {
    if (event.target === outgoingPage) finishTransition();
  });
  transitionTimer = window.setTimeout(finishTransition, 1000);
  finishActivePageTransition = () => finishTransition(true);
}

// Runs once the page has finished sliding in (straight away if it isn't sliding), so heavy set-up doesn't stall the
// slide; a page only passed through on the way to another never runs it.
function whenPageSettled(page, callback) {
  if (page.classList.contains("page-entering")) page.addEventListener("page-ready", callback, { once: true });
  else callback();
}

function enableHeroAutoplay(frame) {
  const project = projects.find((item) => item.id === activeProjectId);
  if (!project) return;
  const currentIndex = activeImageIndex;
  const video = frame.querySelector("video");
  let timer = null;
  let disposed = false;
  let interactionPaused = false;
  // A mini-game being played pauses the slideshow; it picks up again once the game ends (three.js/game-resume-lock.js).
  const gamePlaying = () => document.documentElement.hasAttribute("data-game-playing");
  const clearTimer = () => {
    window.clearTimeout(timer);
    timer = null;
  };
  const advance = () => {
    clearTimer();
    if (disposed || interactionPaused || gamePlaying() || !frame.isConnected || document.hidden || !project.images.length) return;
    if (video ? !video.ended && !video.error : mediaAutoplayStopped) return;
    if (mediaDragActive || pageDrag || projectView.querySelector(".page-outgoing")) {
      timer = window.setTimeout(advance, 250);
      return;
    }
    const nextIndex = adjacentMediaIndex(project, currentIndex, 1);
    if (nextIndex === currentIndex) return;
    frame.dispatchEvent(new CustomEvent("hero-navigate", {
      detail: { direction: 1, imageIndex: nextIndex, automatic: true },
    }));
  };
  const schedule = () => {
    clearTimer();
    if (disposed || interactionPaused || gamePlaying() || document.hidden) return;
    if (video) {
      if (video.ended) advance();
    } else if (project.images.length > 1 && !mediaAutoplayStopped) {
      timer = window.setTimeout(advance, 7000);
    }
  };
  video?.addEventListener("ended", advance);

  if (frame.classList.contains("controller-frame")) {
    const pauseForInteraction = (event) => {
      if (!event.target.closest(".controller-viewer") || frame.classList.contains("is-settling")) return;
      interactionPaused = true;
      clearTimer();
    };
    // Hovering the viewer already counts as interest, so the slideshow stops before any click.
    for (const type of ["pointerover", "pointerdown", "click", "wheel", "keydown"]) {
      frame.addEventListener(type, pauseForInteraction, { capture: true, passive: true });
    }
  }

  document.addEventListener("visibilitychange", schedule);
  document.addEventListener("game-playing-change", schedule);
  frame.addEventListener("pointerdown", clearTimer);
  frame.addEventListener("pointerup", schedule);
  frame.addEventListener("pointercancel", schedule);
  frame.addEventListener("lostpointercapture", schedule);
  frame.addEventListener("hero-navigate", clearTimer);
  frame.addEventListener("hero-dispose", () => {
    disposed = true;
    clearTimer();
    document.removeEventListener("visibilitychange", schedule);
    document.removeEventListener("game-playing-change", schedule);
  });
  schedule();
}

const toyModules = {
  "source-light": () => import(new URL("three.js/source/source-light.js?v=65", document.baseURI).href),
  "magnetic-cube": () => import(new URL("three.js/impact/magnetic-cube.js?v=54", document.baseURI).href),
  "voxel-title": () => import(new URL("three.js/impact/magnetic-cube.js?v=54", document.baseURI).href),
};
// Mini-games, and the icons that start them, only where they are played: with a mouse, on the desktop layout. Not on
// touch screens, nor in one column (phones, tablets, windows up to 1180px wide: "Tablets and phones" in the CSS).
const miniGamesMedia = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1181px)");
const supportsMiniGames = () => miniGamesMedia.matches;

// Until its toy runs, Source's avatar is painted with the same canvas call as source-light.js:
// the CSS background renders the SVG visibly bolder, and the swap showed as the page slid in.
const sourceAvatar = new Image();
sourceAvatar.src = new URL("three.js/source/source-avatar.svg?v=2", document.baseURI).href;
function paintSourcePlaceholders(root) {
  root.querySelectorAll('.toy-widget[data-toy="source-light"] .toy-canvas:not([data-ready="true"])').forEach((canvas) => {
    const paint = () => {
      const width = canvas.offsetWidth, height = canvas.offsetHeight;
      if (canvas.dataset.ready === "true" || !width || !height) return;
      // Same density as the toy, which draws unscaled at up to 1.5 device pixels per CSS pixel.
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5) * canvas.getBoundingClientRect().height / height;
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      const context = canvas.getContext("2d");
      context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
      const avatarHeight = height * .77727, avatarWidth = avatarHeight * 152 / 114;
      context.drawImage(sourceAvatar, (width - avatarWidth) / 2, (height - avatarHeight) / 2, avatarWidth, avatarHeight);
      canvas.dataset.placeholder = "true";
    };
    if (sourceAvatar.complete && sourceAvatar.naturalWidth > 0) paint();
    else sourceAvatar.addEventListener("load", paint, { once: true });
  });
}

// Prepare Impact's font and renderer while the visitor browses the portfolio, and build its kept cube once the site is
// quiet, so a first visit to Impact already slides it in drawn.
if (supportsMiniGames()) {
  void toyModules["voxel-title"]().catch(() => {});
  void document.fonts.load('700 128px "Raleway"', "Impact").catch(() => {});
  const whenIdle = window.requestIdleCallback || ((callback) => window.setTimeout(callback, 1));
  window.addEventListener("load", () => window.setTimeout(() => whenIdle(() => {
    toyModules["magnetic-cube"]().then((module) => module.getKeptCube()).catch(() => {});
  }, { timeout: 4000 }), 2000), { once: true });
}

// Impact's cube is built once per visit and kept (see getKeptCube in magnetic-cube.js): a page borrows it as soon as it
// is made, so it slides in already drawn, its picture holding its place only until it is built (then once the page has
// slid in, as other toys). A page sliding out keeps a still copy of it.
function enableKeptCube(frame) {
  if (!supportsMiniGames()) return;
  const placeholder = frame.querySelector("canvas");
  const surface = frame.closest(".project-layout");
  if (!placeholder || !surface) return;
  let cube = null;
  let still = null;
  let gone = false;
  const show = (module) => {
    if (gone || cube || !frame.isConnected || frame.closest(".page-outgoing, .page-drag-preview")) return;
    cube = module.getKeptCube();
    cube.canvas.className = "hero-image toy-canvas toy-surface-canvas";
    cube.canvas.dataset.ready = "true";
    cube.canvas.setAttribute("aria-hidden", "true");
    surface.classList.add("toy-stage");
    cube.attach(frame, surface);
    frame.tabIndex = -1;
    frame.setAttribute("role", "button");
    frame.setAttribute("aria-label", placeholder.getAttribute("aria-label"));
    placeholder.tabIndex = -1;
    placeholder.setAttribute("aria-hidden", "true");
    placeholder.dataset.ready = "true";
  };
  let showAfterSlide = null;
  frame.addEventListener("hero-dispose", (event) => {
    gone = true;
    if (showAfterSlide) frame.removeEventListener("hero-ready", showAfterSlide);
    if (event.detail?.preserveVisual && cube && cube.canvas.parentElement === surface && !still) {
      still = cube.snapshot();
      still.className = cube.canvas.className;
      still.style.cssText = cube.canvas.style.cssText;
      still.dataset.ready = "true";
      still.setAttribute("aria-hidden", "true");
      cube.canvas.replaceWith(still);
    }
    if (!event.detail?.preserveVisual) still?.remove();
    cube?.detach(frame);
  });
  toyModules["magnetic-cube"]().then((module) => {
    if (module.keptCubeBuilt() || !frame.closest(".page-entering")) show(module);
    else frame.addEventListener("hero-ready", showAfterSlide = () => show(module), { once: true });
  }).catch((error) => console.error("Interactive scene unavailable", error));
}

function enableToy(frame) {
  if (frame.dataset.toy === "magnetic-cube") return enableKeptCube(frame);
  if (!supportsMiniGames()) return;
  let disposed = false;
  let frozen = false;
  let instance = null;
  let frozenCanvas = null;
  const canvas = frame.querySelector("canvas");
  if (!canvas) return;
  const start = async () => {
    if (disposed || frozen || !frame.isConnected || frame.closest(".page-outgoing, .page-drag-preview")) return;
    try {
      const module = await toyModules[frame.dataset.toy]();
      const titleStyle = getComputedStyle(frame.closest("h1") || frame);
      if (frame.dataset.toyText) await document.fonts.load(`${titleStyle.fontWeight} 128px ${titleStyle.fontFamily}`, frame.dataset.toyText);
      if (disposed || frozen || !frame.isConnected) return;
      const surface = frame.classList.contains("toy-widget") ? frame.closest(".project-layout") : null;
      if (surface) {
        surface.classList.add("toy-stage");
        frame.tabIndex = -1;
        frame.setAttribute("role", "button");
        frame.setAttribute("aria-label", canvas.getAttribute("aria-label"));
        canvas.tabIndex = -1;
        canvas.setAttribute("aria-hidden", "true");
        canvas.classList.add("toy-surface-canvas");
        surface.append(canvas);
      }
      const createToy = module.createToy || module.createMagneticCube;
      instance = createToy(canvas, {
        color: frame.dataset.toyColor || 0x1769f5,
        text: frame.dataset.toyText || "",
        fontFamily: titleStyle.fontFamily,
        fontWeight: titleStyle.fontWeight,
        anchor: surface ? frame : null,
        surface,
      });
      canvas.dataset.ready = "true";
      // The voxel title shows its crisp label itself while at rest (see magnetic-cube.js).
      frame.closest(".voxel-title")?.classList.add("is-ready");
    } catch (error) {
      if (disposed || frozen) return;

      console.error("Interactive scene unavailable", error);
    }
  };
  frame.addEventListener("hero-dispose", (event) => {
    frozen = true;
    if (event.detail?.preserveVisual) {
      instance?.pause?.();
      const title = frame.closest(".voxel-title");
      if (title) {
        title.classList.remove("is-ready");
        title.querySelector(".voxel-title-label")?.style.removeProperty("visibility");
      }
      if (instance && canvas.isConnected && !frozenCanvas) {
        frozenCanvas = instance.snapshot({ hideTitle: Boolean(title) });
        frozenCanvas.className = canvas.className;
        frozenCanvas.style.cssText = canvas.style.cssText;
        frozenCanvas.dataset.ready = "true";
        frozenCanvas.setAttribute("aria-hidden", "true");
        canvas.replaceWith(frozenCanvas);
      }
    }
    else {
      disposed = true;
      instance?.dispose();
      instance = null;
      if (canvas.classList.contains("toy-surface-canvas")) canvas.remove();
      frozenCanvas?.remove();
    }
    frame.removeEventListener("hero-ready", start);
  });
  if (frame.closest(".page-entering")) frame.addEventListener("hero-ready", start, { once: true });
  else start();
}

// Touch swipes (the page, the media): touch events rather than pointer events, so that scrolling and pinch zoom stay
// the browser's own. A touch is claimed only once its first clear move goes sideways; up or down, it is left alone.
// Near the screen's sides, a swipe is left to the phone's own Back gesture.
const SWIPE_EDGE = 20;

function findTouch(event, touchId) {
  return [...event.changedTouches].find((touch) => touch.identifier === touchId);
}

// Zoomed in, a swipe moves around the enlarged page.
function swipeCanStart(touch) {
  return (window.visualViewport?.scale ?? 1) <= 1.01
    && touch.clientX >= SWIPE_EDGE && touch.clientX <= window.innerWidth - SWIPE_EDGE;
}

// "x" once the touch clearly moves sideways and can still be claimed, "y" when it is the browser's (up or down, or
// already scrolling), null while the move is too small to tell.
function swipeAxis(event, swipe, touch) {
  const deltaX = touch.clientX - swipe.startX;
  const deltaY = touch.clientY - swipe.startY;
  if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < 4) return null;
  return Math.abs(deltaX) > Math.abs(deltaY) && event.cancelable ? "x" : "y";
}

function trackSwipe(swipe, event, touch) {
  swipe.samples.push([event.timeStamp, touch.clientX]);
  while (event.timeStamp - swipe.samples[0][0] > 150) swipe.samples.shift();
}

// Whether a swipe let go moves on: past `distance`, or flung. The finger's speed over its last tenth of a second
// counts: a quick flick is enough, a flick back cancels.
function swipeMovesOn(swipe, event, touch, distance) {
  const recent = swipe.samples.find(([time]) => event.timeStamp - time <= 100);
  const elapsed = recent ? event.timeStamp - recent[0] : 0;
  const speed = elapsed > 0 ? (touch.clientX - recent[1]) / elapsed : 0;
  if (Math.abs(speed) < .5) return Math.abs(swipe.deltaX) >= distance;
  return Math.sign(speed) === Math.sign(swipe.deltaX) && Math.abs(swipe.deltaX) >= 24;
}

function enableHeroDrag(frame) {
  const isController = frame.classList.contains("controller-frame");
  if (isController) {
    const track = document.createElement("div");
    track.className = "hero-track";
    frame.querySelector(".controller-viewer").before(track);
    track.append(frame.querySelector(".controller-viewer"));
    let disposed = false;
    frame.addEventListener("hero-dispose", () => { disposed = true; }, { once: true });
    import(new URL("three.js/space-age-racer/controller-viewer/controller-viewer.js?v=77", document.baseURI).href)
      .then(module => { if (!disposed && frame.isConnected) return module.enableController(frame); })
      .catch(error => {
        if (!disposed) { frame.querySelector(".controller-error").hidden = false; frame.classList.add("controller-unavailable"); }
        console.error("Controller 3D could not be loaded", error);
      });
  }
  const image = frame.querySelector(isController ? ".controller-canvas" : ".hero-image");
  const track = frame.querySelector(".hero-track");
  if (image.tagName === "VIDEO") {
    const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const updateVideoControls = () => {
      image.controls = !frame.classList.contains("is-settling") && (!supportsHover || image.matches(":hover") || image.matches(":focus-visible"));
    };
    image.addEventListener("pointerenter", updateVideoControls);
    image.addEventListener("pointerleave", updateVideoControls);
    image.addEventListener("focus", updateVideoControls);
    image.addEventListener("blur", updateVideoControls);
    image.tabIndex = 0;
    updateVideoControls();
    // The still poster stays over the video until its first frame is actually on screen. Both are
    // drawn by the same CSS box, so the hand-over cannot shift the picture (the video element's own
    const fallback = frame.querySelector(".hero-video-fallback");
    image.addEventListener("error", () => { fallback.hidden = false; });
    image.addEventListener("playing", () => { fallback.hidden = true; });
    if (image.error) fallback.hidden = false;
    image.muted = true;
    image.volume = 0.25;
    const startVideo = () => {
      if (frame.isConnected && !frame.closest(".page-outgoing, .page-drag-preview")) image.play().catch(() => {});
    };
    if (frame.closest(".page-entering")) {
      frame.addEventListener("hero-ready", startVideo, { once: true });
      frame.addEventListener("hero-dispose", () => frame.removeEventListener("hero-ready", startVideo), { once: true });
    } else {
      startVideo();
    }
  }
  let drag = null;
  // How far the picture must be dragged for the next one to come in when it is let go.
  const swipeThreshold = (width) => Math.max(40, Math.min(100, width * .12));
  let previews = [];
  let animations = [];
  let settling = false;
  let settlingTargetIndex = null;
  let sequence = 0;
  const cleanup = (event) => {
    const preserveVisual = event?.detail?.preserveVisual;
    sequence += 1;
    if (preserveVisual) animations.forEach((animation) => {
      try { animation.commitStyles(); } catch {}
    });
    animations.forEach((animation) => animation.cancel());
    animations = [];
    if (!preserveVisual) {
      previews.forEach((preview) => preview.remove());
      previews = [];
      track.style.translate = "0px 0px";
    }
    frame.classList.remove("is-dragging", "is-settling");
    settling = false;
    settlingTargetIndex = null;
    if (frame.isConnected && !frame.closest(".page-outgoing")) mediaDragActive = false;
    const pointerId = drag?.pointerId;
    drag = null;
    if (pointerId !== undefined && frame.hasPointerCapture(pointerId)) frame.releasePointerCapture(pointerId);
  };
  image.addEventListener("dragstart", (event) => event.preventDefault());
  const createPreviews = (project, currentIndex) => [-1, 1].map((direction) => {
    const preview = document.createElement("img");
    const index = adjacentMediaIndex(project, currentIndex, direction);
    preview.className = "hero-image hero-preview";
    preview.src = mediaPreview(project, index);
    preview.alt = "";
    preview.setAttribute("aria-hidden", "true");
    preview.style.left = `${direction * 100}%`;
    preview.style.right = "auto";
    track.append(preview);
    return preview;
  });
  frame.addEventListener("pointerdown", (event) => {
    if (isController) return;
    if (event.pointerType !== "mouse" || event.button !== 0 || event.target.closest("button")) return;
    if (image.tagName === "VIDEO" && event.clientY > frame.getBoundingClientRect().bottom - 48) return;
    if (settling || projectView.querySelector(".page-outgoing")) return;
    const project = projects.find((item) => item.id === activeProjectId);
    if (!project) return;
    const currentIndex = activeImageIndex;
    const width = frame.getBoundingClientRect().width;
    drag = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, deltaX: 0, moved: false, width, project, currentIndex };
    if (!previews.length) previews = createPreviews(project, currentIndex);
    mediaDragActive = true;
    frame.setPointerCapture(event.pointerId);
  });
  const finish = async (event, cancelled = false, forcedDirection = null, automatic = false) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const releasedDrag = drag;
    drag = null;
    frame.classList.remove("is-dragging");
    if (event.pointerId !== undefined && frame.hasPointerCapture(event.pointerId)) frame.releasePointerCapture(event.pointerId);
    if (!releasedDrag.moved) {
      cleanup();
      return;
    }
    // A swipe is taking control even when it falls short and the picture springs back.
    if (!automatic) mediaAutoplayStopped = true;
    // A finger's swipe has already been judged, its speed included (endTouch).
    const advance = forcedDirection !== null
      || (!cancelled && (releasedDrag.movesOn ?? Math.abs(releasedDrag.deltaX) >= swipeThreshold(releasedDrag.width)));
    const direction = forcedDirection ?? (releasedDrag.deltaX < 0 ? 1 : -1);
    const transitionDuration = automatic ? 2000 : forcedDirection !== null ? 650 : 800;
    const nextIndex = releasedDrag.targetIndex ?? adjacentMediaIndex(releasedDrag.project, releasedDrag.currentIndex, direction);
    if (advance) {
      syncMediaGallery(nextIndex, direction, automatic);
    }
    const destination = advance ? -direction * releasedDrag.width : 0;
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : transitionDuration;
    settling = true;
    settlingTargetIndex = advance ? nextIndex : releasedDrag.currentIndex;
    frame.classList.add("is-settling");
    const currentSequence = sequence;
    const incomingImage = advance ? previews[direction === 1 ? 1 : 0] : null;
    if (incomingImage) {
      await incomingImage.decode().catch(() => {});
      if (sequence !== currentSequence || !frame.isConnected) return;
    }
    if (advance && image.tagName === "VIDEO") {
      image.controls = false;
      image.pause();
    }
    animations = [track.animate([
      { translate: `${releasedDrag.deltaX}px 0` },
      { translate: `${destination}px 0` },
    ], { duration, easing: forcedDirection !== null && !automatic ? "cubic-bezier(.4, 0, .2, 1)" : "cubic-bezier(.22, 1, .36, 1)", fill: "forwards" })];
    Promise.all(animations.map((animation) => animation.finished)).then(() => {
      if (sequence !== currentSequence || !frame.isConnected) return;
      cleanup();
      if (advance) {
        selectMediaImage(releasedDrag.project, nextIndex, false, incomingImage);
      }
      const requestedDirection = pendingHeroDirection;
      const requestedIndex = pendingHeroIndex;
      pendingHeroDirection = null;
      pendingHeroIndex = null;
      if (requestedDirection !== null && requestedIndex !== (advance ? nextIndex : releasedDrag.currentIndex)) {
        projectView.querySelector(".hero-frame")?.dispatchEvent(new CustomEvent("hero-navigate", {
          detail: { direction: requestedDirection, imageIndex: requestedIndex },
        }));
      }
    }).catch(() => {});
  };
  frame.addEventListener("hero-navigate", (event) => {
    if (settling) {
      if (event.detail.imageIndex != null && event.detail.imageIndex === settlingTargetIndex) return;
      pendingHeroDirection = event.detail.direction;
      pendingHeroIndex = event.detail.imageIndex ?? null;
      return;
    }
    if (drag || projectView.querySelector(".page-outgoing")) return;
    const project = projects.find((item) => item.id === activeProjectId);
    if (!project) return;
    const currentIndex = activeImageIndex;
    if (event.detail.imageIndex != null && event.detail.imageIndex === currentIndex) return;
    const width = frame.getBoundingClientRect().width;
    if (!previews.length) previews = createPreviews(project, currentIndex);
    const targetIndex = event.detail.imageIndex ?? null;
    if (targetIndex !== null) {
      previews[event.detail.direction === 1 ? 1 : 0].src = mediaPreview(project, targetIndex);
    }
    drag = { pointerId: -1, deltaX: 0, moved: true, width, project, currentIndex, targetIndex };
    mediaDragActive = true;
    finish({ pointerId: -1 }, false, event.detail.direction, event.detail.automatic === true);
  });
  frame.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;
    if (!drag.moved && Math.abs(deltaY) > Math.abs(deltaX) + 8) {
      finish(event, true);
      return;
    }
    if (!drag.moved && Math.abs(deltaX) < 7) return;
    drag.moved = true;
    drag.deltaX = Math.max(-drag.width, Math.min(drag.width, deltaX));
    frame.classList.add("is-dragging");
    track.style.translate = `${drag.deltaX}px 0`;
    window.getSelection()?.removeAllRanges();
    event.preventDefault();
  });
  frame.addEventListener("pointerup", (event) => finish(event));
  frame.addEventListener("pointercancel", (event) => finish(event, true));
  frame.addEventListener("lostpointercapture", (event) => finish(event, true));

  // Touch screens: the same with a finger (see swipeAxis). Not on the video's controls bar, nor on the 3D controller,
  // which the finger turns.
  let touchSwipe = null;
  frame.addEventListener("touchstart", (event) => {
    // A second finger: a pinch, not a swipe.
    if (event.touches.length > 1) {
      touchSwipe = null;
      if (drag?.touchId !== undefined) finish({}, true);
      return;
    }
    const touch = event.changedTouches[0];
    if (isController || drag || settling || !swipeCanStart(touch) || event.target.closest("button")) return;
    if (image.tagName === "VIDEO" && touch.clientY > frame.getBoundingClientRect().bottom - 48) return;
    touchSwipe = { touchId: touch.identifier, startX: touch.clientX, startY: touch.clientY };
  }, { passive: true });
  frame.addEventListener("touchmove", (event) => {
    if (touchSwipe) {
      const touch = findTouch(event, touchSwipe.touchId);
      if (!touch) return;
      const axis = swipeAxis(event, touchSwipe, touch);
      if (!axis) return;
      const { touchId, startX, startY } = touchSwipe;
      touchSwipe = null;
      if (axis !== "x" || drag || settling || !frame.isConnected || projectView.querySelector(".page-outgoing")) return;
      const project = projects.find((item) => item.id === activeProjectId);
      if (!project) return;
      const currentIndex = activeImageIndex;
      const width = frame.getBoundingClientRect().width;
      drag = { touchId, startX, startY, deltaX: 0, moved: true, width, project, currentIndex, samples: [] };
      if (!previews.length) previews = createPreviews(project, currentIndex);
      mediaDragActive = true;
      frame.classList.add("is-dragging");
    }
    if (drag?.touchId === undefined) return;
    const touch = findTouch(event, drag.touchId);
    if (!touch) return;
    if (event.cancelable) event.preventDefault();
    trackSwipe(drag, event, touch);
    drag.deltaX = Math.max(-drag.width, Math.min(drag.width, touch.clientX - drag.startX));
    track.style.translate = `${drag.deltaX}px 0`;
  }, { passive: false });
  const endTouch = (event) => {
    if (touchSwipe && findTouch(event, touchSwipe.touchId)) touchSwipe = null;
    if (drag?.touchId === undefined) return;
    const touch = findTouch(event, drag.touchId);
    if (!touch) return;
    if (event.type === "touchend") drag.movesOn = swipeMovesOn(drag, event, touch, swipeThreshold(drag.width));
    finish({}, event.type === "touchcancel");
  };
  frame.addEventListener("touchend", endTouch);
  frame.addEventListener("touchcancel", endTouch);
  frame.addEventListener("hero-dispose", cleanup);
  const warmProject = projects.find(item => item.id === activeProjectId);
  if (warmProject) {
    const warmIndex = activeImageIndex;
    previews = createPreviews(warmProject, warmIndex);
    previews.forEach(preview => { preview.decoding = "async"; preview.decode().catch(() => {}); });
  }
  enableHeroAutoplay(frame);
}

function renderMediaMarkup(project, imageIndex) {
  return `
    <div class="media-stack">
      ${renderHeroMarkup(project, imageIndex)}
      <div class="gallery-shell">
        <button class="gallery-arrow" type="button" data-gallery-direction="-1" aria-label="Previous images" title="Previous images"><span aria-hidden="true">‹</span></button>
        <div class="gallery" aria-label="${project.title} images" tabindex="0">
          ${project.video ? `<button class="gallery-thumb video-thumb" type="button" data-image="-1" aria-label="Show the ${project.title} video" aria-pressed="${imageIndex === -1}"><img src="${thumbPath(project, project.images[0])}" data-full="${imagePath(project, project.images[0])}" alt="" /><span class="video-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="m9 5 11 7-11 7Z" /></svg></span></button>` : ""}
          ${project.id === "spaceage" ? `<button class="gallery-thumb controller-thumb" type="button" data-image="-2" aria-label="Explore the controller in 3D" aria-pressed="${imageIndex === -2}"><img src="Assets/spaceageracer/img/thumbs/spaceage-minia3d.webp" data-full="Assets/spaceageracer/img/spaceage-minia3d.webp" alt="" /><span class="controller-thumb-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9ZM4 7.5l8 4.5 8-4.5M12 12v9" /></svg></span></button>` : ""}
          ${project.images.map((image, index) => project.video && index === 0 ? "" : `
            <button class="gallery-thumb" type="button" data-image="${index}" aria-label="Show ${project.title} image ${index + 1}" aria-pressed="${index === imageIndex}">
              <img src="${thumbPath(project, image)}" data-full="${imagePath(project, image)}" alt="" loading="${index < 5 ? "eager" : "lazy"}" />
            </button>
          `).join("")}
        </div>
        <button class="gallery-arrow" type="button" data-gallery-direction="1" aria-label="Next images" title="Next images"><span aria-hidden="true">›</span></button>
      </div>
    </div>
  `;
}

function renderProjectTag(tag) {
  return `<span>${escapeText(tag)}</span>`;
}

function escapeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

// **words** in bold, and [words](media:N) as a link that shows the project's media N (its thumbnail's data-image) in the
// hero frame.
function formatProjectText(value) {
  return escapeText(value)
    .replace(/\*\*([^*]+)\*\*/g, '<strong class="project-text-bold">$1</strong>')
    .replace(/\[([^\]]+)\]\(media:(-?\d+)\)/g, '<button class="project-text-link" type="button" data-show-media="$2">$1</button>');
}

// A project's identity card: its key facts by name in content.json ("facts"), shown in this order with these labels,
// each only if given. A fact can have a shorter wording for phones ("factsShort"), where the card is one tight row.
const projectFactLabels = { role: "Role", duration: "Duration", team: "Team", engine: "Engine", platforms: "Platforms", tools: "Tools" };

function renderProjectFacts(facts = {}, factsShort = {}) {
  const shown = Object.entries(projectFactLabels).filter(([key]) => facts[key]);
  if (!shown.length) return "";
  const value = (key) => factsShort[key] && factsShort[key] !== facts[key]
    ? `<span class="fact-full">${escapeText(facts[key])}</span><span class="fact-short">${escapeText(factsShort[key])}</span>`
    : escapeText(facts[key]);
  return `<div class="project-facts"><dl aria-label="Project facts">${shown.map(([key, label]) => `<div><dt>${label}</dt><dd>${value(key)}</dd></div>`).join("")}</dl></div>`;
}

// The widths of each title and context line (studio · publisher) in em: a one-column layout shrinks one that would
// wrap just enough to keep it on one line (styles.css: --title-em; --context-em, measured without its letter spacing,
// which the layouts set apart, and --context-chars, the letters that spacing applies to). Measured once the contents
// are in, then again whenever fonts finish loading, so it always matches the font on screen; until the first measure
// they wrap as before.
const headingFits = new Map();
function headingFitStyle(project) {
  const fit = headingFits.get(project.id);
  return fit ? `--title-em: ${fit.title}; --context-em: ${fit.context}; --context-chars: ${fit.chars};` : "";
}
function measureHeadingFits() {
  const probe = document.createElement("div");
  probe.className = "project-copy";
  probe.setAttribute("aria-hidden", "true");
  // In an empty box: these lines are far wider than a phone's screen, which would zoom out for a moment to fit them and
  // lose the reader's place in the page and the dock's.
  probe.style.cssText = "position: absolute; top: 0; left: 0; width: 0; height: 0; overflow: hidden; visibility: hidden;";
  probe.innerHTML = '<span class="project-title"></span><p class="project-subtitle"></p>';
  const [title, context] = probe.children;
  const measured = "display: inline-block; width: max-content; max-width: none; margin: 0; white-space: nowrap; font-size: 100px;";
  title.style.cssText = measured;
  context.style.cssText = `${measured} letter-spacing: 0;`;
  document.body.append(probe);
  for (const project of projects) {
    if (!project.title) continue;
    title.textContent = project.title;
    context.textContent = project.context || "";
    headingFits.set(project.id, {
      title: (title.getBoundingClientRect().width / 100).toFixed(4),
      context: (context.getBoundingClientRect().width / 100).toFixed(4),
      chars: [...(project.context || "")].length,
    });
  }
  probe.remove();
  projectView.querySelectorAll(".project-layout[data-project-id]").forEach((page) => {
    const fit = headingFits.get(page.dataset.projectId);
    if (!fit) return;
    page.style.setProperty("--title-em", fit.title);
    page.style.setProperty("--context-em", fit.context);
    page.style.setProperty("--context-chars", fit.chars);
  });
}
document.fonts.ready.then(measureHeadingFits);
document.fonts.addEventListener("loadingdone", measureHeadingFits);

function projectPageMarkup(project, imageIndex) {
  const tags = project.tags || [];
  const fitStyle = headingFitStyle(project);
  return `
    <div class="project-layout${tags.includes("Quality Assurance") ? " is-qa-project" : ""}" data-project-id="${escapeText(project.id)}"${fitStyle ? ` style="${fitStyle}"` : ""}>
      ${renderMediaMarkup(project, imageIndex)}
      <div class="project-copy">
        ${!supportsMiniGames() ? `<h1 class="project-title">${escapeText(project.title)}</h1>` : project.id === "age" ? `<div class="sigmar-title-row"><h1 class="project-title">${escapeText(project.title)}</h1><span class="sigmar-hammer" aria-hidden="true"><img src="three.js/ageofsigmar/storm-hammer-compact-v2.png?v=1" alt="" draggable="false" decoding="async" /></span></div>` : project.id === "spaceage" ? `<div class="space-racer-title-row"><div class="space-racer-heading"><h1 class="project-title">${escapeText(project.title)}</h1><button class="space-racer-play" type="button" aria-label="Play Space Age Racer" aria-pressed="false"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5 19 12 9 19Z" fill="currentColor"/></svg></button></div></div>` : project.id === "proteo" ? `<div class="proteo-title-row"><h1 class="project-title">${escapeText(project.title)}</h1><button class="proteo-play" type="button" aria-label="Grab the Proteo ball" aria-pressed="false"><img src="three.js/proteo/proteo-ball-red.svg?v=7" alt="" draggable="false" /></button></div>` : project.id === "aeon" ? `<div class="aeon-title-row"><h1 class="project-title"><button class="aeon-strike" type="button" aria-label="${escapeText(project.title)}">${escapeText(project.title)}</button></h1><span class="aeon-fist-halo" aria-hidden="true"></span><img class="aeon-title-logo" src="three.js/aeon/fist-aeon.png" alt="" aria-hidden="true" draggable="false" /></div>` : project.id === "arup" ? `<div class="arup-title-row"><h1 class="project-title arup-title">
          <span class="arup-title-toggle" aria-pressed="false">
            <span class="arup-title-text">${[...project.title].map(letter => `<span>${escapeText(letter)}</span>`).join("")}</span>
            <span class="arup-title-logos" aria-hidden="true">${["A", "R", "U", "P"].map(letter => `<img src="three.js/ARUP/${letter}-logo.png" alt="" draggable="false" decoding="async" />`).join("")}</span>
          </span>
        </h1><button class="arup-play" type="button" aria-label="Play ARUP" aria-pressed="false"><svg class="arup-play-cube" viewBox="0 0 64 72" aria-hidden="true" focusable="false"><path fill="#ffe680" d="M32 4 59 19 32 35 5 19Z"/><path fill="#df493e" d="M5 19 32 35 32 67 5 51Z"/><path fill="#49a868" d="M32 35 59 19 59 51 32 67Z"/><path fill="none" stroke="#000" stroke-width="1.4" stroke-linejoin="round" d="M32 4 59 19V51L32 67 5 51V19ZM5 19 32 35 59 19M32 35V67"/></svg></button></div>` : project.titleToy?.id === "voxel-title" ? `<div class="project-title-row"><h1 class="project-title voxel-title">
          <span class="voxel-title-label">${escapeText(project.title)}</span>
          <span class="toy-widget" data-toy="voxel-title" data-toy-text="${escapeText(project.title)}" data-toy-color="#111111">
            <canvas class="hero-image toy-canvas" tabindex="0" role="button" aria-label="${escapeText(project.title)}"></canvas>
          </span>
        </h1>
        ${project.titleCube ? `<div class="toy-widget" data-toy="${escapeText(project.titleCube.id)}" data-toy-color="#ed5aaa">
          <canvas class="hero-image toy-canvas" tabindex="0" role="button" aria-label="Interactive cube"></canvas>
        </div>` : ""}
        </div>` : project.id === "necromunda" ? `<div class="necro-title-row"><h1 class="project-title necro-title">${escapeText(project.title)}</h1><button class="necro-play" type="button" aria-label="Play the shooting gallery" aria-pressed="false"><img src="three.js/necromunda/rifle.svg?v=2" alt="" draggable="false" /><img class="necro-rifle-bolt" src="three.js/necromunda/rifle-bolt.svg" alt="" draggable="false" /></button></div>` : project.titleToy ? `<div class="project-title-row">
          <h1 class="project-title">${escapeText(project.title)}</h1>
          <div class="toy-widget" data-toy="${escapeText(project.titleToy.id)}" data-toy-color="#ed5aaa">
            <canvas class="hero-image toy-canvas" tabindex="0" role="button" aria-label="${escapeText(project.title)}"></canvas>
          </div>
        </div>` : `<h1 class="project-title">${escapeText(project.title)}</h1>`}
        <div class="copy-rule" aria-hidden="true"></div>
        ${project.context ? `<p class="project-subtitle">${escapeText(project.context)}</p>` : ""}
        ${renderProjectFacts(project.facts, project.factsShort)}
        ${(project.sections || []).filter((section) => section.title || section.content).map((section) => `
          <section class="project-paragraph">
            ${section.title ? `<h2 class="project-subtitle"><span class="section-dot" aria-hidden="true"></span>${escapeText(section.title)}</h2>` : ""}
            <div class="copy-rule" aria-hidden="true"></div>
            ${section.content ? `<p class="project-description">${formatProjectText(section.content)}</p>` : ""}
          </section>
        `).join("")}
      </div>
    </div>
  `;
}

function aboutPageMarkup() {
  const tagline = escapeText(aboutMedia.tagline || "").replace(/new ideas/i, '<span class="about-tagline-accent">$&</span>');
  return `
    <div class="about-layout">
      <figure class="about-photo">
        <span class="about-photo-panel">
          ${aboutMedia.photo
            ? `<img class="about-photo-image" src="${escapeText(aboutMedia.photo)}" alt="${escapeText(aboutMedia.title1)}" />`
            : `<span class="about-photo-image is-placeholder" aria-hidden="true"></span>`}
        </span>
      </figure>
      <div class="about-copy-wrap project-copy">
        <p class="about-hello">Hello, I'm</p>
        <h1 class="about-title">${escapeText(aboutMedia.title1)}</h1>
        ${aboutMedia.title2 ? `<p class="about-roles">${escapeText(aboutMedia.title2)}</p>` : ""}
        ${aboutMedia.tagline ? `<p class="about-tagline">${tagline}</p>` : ""}
        ${aboutMedia.texte ? `<p class="about-bio">${escapeText(aboutMedia.texte)}</p>` : ""}
        <div class="about-actions">
          <button class="about-discover" type="button">Discover my work</button>
          ${(aboutMedia.links || []).length ? `<nav class="about-contacts" aria-label="Contact">${aboutMedia.links.map((link) => link.url
            ? `<a href="${escapeText(link.url)}" target="_blank" rel="noopener">${escapeText(link.label)}</a>`
            : `<span class="is-pending" title="Link to add">${escapeText(link.label)}</span>`).join("")}</nav>` : ""}
        </div>
      </div>
      <div class="about-room" aria-hidden="true">
        <img class="about-room-poster" src="three.js/about/desk-room-poster-1x.webp?v=3" srcset="three.js/about/desk-room-poster-1x.webp?v=3 1x, three.js/about/desk-room-poster-2x.webp?v=3 2x" alt="" />
      </div>
    </div>
  `;
}


projectView.addEventListener("click", (event) => {
  if (!event.target.closest(".about-discover") || finishActivePageTransition) return;
  const project = orderedProjects[0];
  if (project) renderProject(project, project.video ? -1 : 0, 0, true, 1);
});

function renderProject(project, imageIndex = project.video ? -1 : 0, galleryScrollLeft = 0, animateTransition = true, navigationDirection = 1) {
  activeProjectId = project.id;
  activeImageIndex = imageIndex;
  mediaAutoplayStopped = false;
  pageArrows.hidden = false;
  previousProjectButton.disabled = false;
  nextProjectButton.disabled = false;
  setAboutSelected(false);
  projectView.setAttribute("aria-busy", "true");
  const projectMarkup = projectPageMarkup(project, imageIndex);
  replaceProjectView(projectMarkup, navigationDirection, animateTransition);
  paintSourcePlaceholders(projectView);
  projectView.querySelectorAll(".arup-play, .space-racer-play, .necro-play, .proteo-play, .aeon-strike, .toy-canvas, .toy-widget").forEach(control => { control.tabIndex = -1; });
  const gallery = projectView.querySelector(".gallery");
  enableGalleryDrag(gallery, galleryScrollLeft);
  enableHeroDrag(projectView.querySelector(".hero-frame"));
  projectView.querySelectorAll(".toy-widget").forEach(enableToy);
  // Impact's tags shatter into cubes like its title.
  const impactPage = project.id === "impact" ? projectView.firstElementChild : null;
  if (impactPage && supportsMiniGames()) import(new URL("three.js/impact/voxel-tags.js?v=7", document.baseURI).href)
    .then(module => {
      if (!impactPage.isConnected || impactPage.classList.contains("page-outgoing")) return;
      impactPage.addEventListener("page-dispose", module.enableVoxelTags(impactPage), { once: true });
    })
    .catch(error => console.error("Impact tags could not be loaded", error));
  const arupTitle = projectView.querySelector(".arup-title-toggle");
  const proteoPlay = projectView.querySelector(".proteo-play");
  if (proteoPlay && supportsMiniGames()) import(new URL("three.js/proteo/proteo-shapes.js?v=34", document.baseURI).href)
    .then(module => { if (proteoPlay.isConnected && !proteoPlay.closest(".page-outgoing")) module.enableShapes(proteoPlay); })
    .catch(error => console.error("Proteo interaction could not be loaded", error));
  if (arupTitle && supportsMiniGames()) import(new URL("three.js/ARUP/arup-runner.js?v=66", document.baseURI).href)
    .then(module => { if (arupTitle.isConnected && !arupTitle.closest(".page-outgoing")) module.enableRunner(arupTitle); })
    .catch(error => console.error("ARUP interaction could not be loaded", error));
  const racerPlay = projectView.querySelector(".space-racer-play");
  if (racerPlay && supportsMiniGames())
    import(new URL("three.js/space-age-racer/mini-game/space-racer.js?v=73", document.baseURI).href)
      .then(module => { if (racerPlay.isConnected && !racerPlay.closest(".page-outgoing")) module.enableRacer(racerPlay); })
      .catch(error => console.error("Racer interaction could not be loaded", error));
  const necroPlay = projectView.querySelector(".necro-play");
  if (necroPlay && supportsMiniGames())
    import(new URL("three.js/necromunda/shooting-gallery.js?v=17", document.baseURI).href)
      .then(async module => {
        await document.fonts.ready;
        if (necroPlay.isConnected && !necroPlay.closest(".page-outgoing")) module.enableGallery(necroPlay);
      }).catch(error => console.error("Necromunda interaction could not be loaded", error));
  const aeonTitle = projectView.querySelector(".aeon-strike");
  if (aeonTitle && supportsMiniGames())
    import(new URL("three.js/aeon/aeon-brawler.js?v=60", document.baseURI).href)
      .then(async module => {
        const logo = aeonTitle.closest(".aeon-title-row")?.querySelector(".aeon-title-logo");
        await Promise.all([document.fonts.ready, logo?.decode().catch(() => {})]);
        if (aeonTitle.isConnected && !aeonTitle.closest(".page-outgoing")) module.enableBrawler(aeonTitle);
      })
      .catch(error => console.error("Aeon interaction could not be loaded", error));

  projectRail.querySelectorAll(".project-link").forEach((button) => {
    button.setAttribute("aria-current", button.dataset.project === project.id ? "page" : "false");
  });
  // Where the dock can't show every logo (phones, tablets upright), the current project's slides to its middle.
  projectRail.dispatchEvent(new CustomEvent("gallery-center", { detail: { selector: '.project-link[aria-current="page"]' } }));
  projectView.setAttribute("aria-busy", "false");
  updatePageUrl(project);
}

function renderAbout(navigationDirection = -1, animateTransition = true) {
  pageArrows.hidden = false;
  previousProjectButton.disabled = false;
  nextProjectButton.disabled = false;
  projectRail.querySelectorAll(".project-link").forEach((button) => button.setAttribute("aria-current", "false"));
  setAboutSelected(true);
  projectView.setAttribute("aria-busy", "true");
  const aboutMarkup = aboutPageMarkup();
  replaceProjectView(aboutMarkup, navigationDirection, animateTransition);
  // A small desk diorama sits right of the pitch; it stays drawn while the page slides out. It is built the first time
  // the page has slid in (or its arrival animation has played), then kept: later visits show it as it was left,
  // sliding in with the page.
  const aboutPage = projectView.firstElementChild;
  const aboutRoom = aboutPage?.querySelector(".about-room");
  if (aboutRoom && getComputedStyle(aboutRoom).display !== "none") import(new URL("three.js/about/desk-room.js?v=430", document.baseURI).href)
    .then(module => {
      const show = () => {
        if (!aboutPage.isConnected || aboutPage.classList.contains("page-outgoing")) return;
        const hide = module.enableDeskRoom(aboutRoom);
        aboutPage.addEventListener("page-dispose", function onDispose(event) {
          if (event.detail?.preserveVisual) return;
          aboutPage.removeEventListener("page-dispose", onDispose);
          hide();
        });
      };
      if (module.deskRoomBuilt()) show();
      else whenPageSettled(aboutPage, () => introDone.then(show));
    })
    .catch(error => console.error("About room could not be loaded", error));
  projectView.setAttribute("aria-busy", "false");
  updatePageUrl(aboutMedia);
}

const dockSpinDirections = new WeakMap();
const dockClickEffects = new WeakMap();

function spinDockIcon(button) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const icon = button.querySelector(".about-preview, img, svg.dock-logo");
  const currentStyle = getComputedStyle(icon);
  const start = { rotate: currentStyle.rotate, translate: currentStyle.translate, scale: currentStyle.scale };
  const state = dockClickEffects.get(button) || { count: 0, animation: null, spinning: false };
  if (state.spinning && state.animation?.playState === "running") return;
  state.count = state.animation?.playState === "running" ? state.count + 1 : 1;
  dockClickEffects.set(button, state);
  const direction = -(dockSpinDirections.get(button) || 1);
  dockSpinDirections.set(button, direction);
  icon.getAnimations().filter((animation) => animation.id === "dock-spin").forEach((animation) => animation.cancel());
  state.spinning = state.count >= 6;
  const spinDirection = Math.random() < .5 ? -1 : 1;
  const keyframes = state.spinning ? [
    { ...start, easing: "ease-in-out" },
    { rotate: "y 0deg", translate: "0 0", scale: "1 1", offset: .12, easing: "cubic-bezier(.25, .6, .3, 1)" },
    { rotate: `y ${spinDirection * 360}deg`, translate: "0 0", scale: "1 1" },
  ] : [
    { ...start, easing: "ease-in-out" },
    { translate: `${direction * 5}px -1px`, rotate: `${direction * 3}deg`, scale: "1 1", offset: .3, easing: "ease-in-out" },
    { translate: `${direction * -5}px -1px`, rotate: `${direction * -3}deg`, scale: "1 1", offset: .65, easing: "ease-in-out" },
    { translate: "0 0", rotate: "0deg", scale: "1 1" },
  ];
  const animationOptions = {
    duration: state.spinning ? 1500 : 660,
    easing: "linear",
  };
  const animation = icon.animate(keyframes, animationOptions);
  animation.id = "dock-spin";
  state.animation = animation;
  animation.finished.then(() => {
    if (state.animation !== animation) return;
    state.count = 0;
    state.spinning = false;
    state.animation = null;
  }).catch(() => {});
}

document.querySelector(".project-dock").addEventListener("click", (event) => {
  const aboutButton = event.target.closest(".about-link");
  if (aboutButton) {
    if (aboutLink.getAttribute("aria-pressed") === "true") {
      spinDockIcon(aboutButton);
    } else {
      if (finishActivePageTransition) return;
      renderAbout(projectNavigationDirection(aboutMedia, aboutButton));
    }
    return;
  }
  const button = event.target.closest("[data-project]");
  if (!button) return;
  const project = projects.find((item) => item.id === button.dataset.project);
  if (!project) return;
  if (project.id === activeProjectId && aboutLink.getAttribute("aria-pressed") !== "true") {
    spinDockIcon(button);
    return;
  }
  // Only changes to another project must wait for the page transition.
  if (finishActivePageTransition) return;
  const direction = projectNavigationDirection(project, button);
  renderProject(project, project.video ? -1 : 0, 0, true, direction);
});

function selectAdjacentProject(direction) {
  if (pageDrag || mediaDragActive || projectView.querySelector(".page-outgoing")) return false;
  if (aboutLink.getAttribute("aria-pressed") === "true") {
    const project = direction < 0 ? orderedProjects[orderedProjects.length - 1] : orderedProjects[0];
    renderProject(project, project.video ? -1 : 0, 0, true, direction);
    return true;
  }

  const currentIndex = orderedProjects.findIndex((project) => project.id === activeProjectId);
  if (direction < 0 && currentIndex === 0) {
    renderAbout(-1);
    return true;
  }
  if (direction > 0 && currentIndex === orderedProjects.length - 1) {
    renderAbout(1);
    return true;
  }
  const project = orderedProjects[currentIndex + direction];
  if (!project) return false;
  renderProject(project, project.video ? -1 : 0, 0, true, direction);
  return true;
}

// The edge arrows and the keyboard wait a moment after each page has arrived before moving on again, so spamming them
// can't start a page's video, mini-games or room right as the next slide begins.
const ADJACENT_PAGE_COOLDOWN = 350;
function stepToAdjacentPage(direction) {
  if (performance.now() - pageSettledAt < ADJACENT_PAGE_COOLDOWN) return;
  selectAdjacentProject(direction);
}

previousProjectButton.addEventListener("click", () => stepToAdjacentPage(-1));
nextProjectButton.addEventListener("click", () => stepToAdjacentPage(1));

function navigateWithKeyboard(direction) {
  if (pageDrag || mediaDragActive) return;
  stepToAdjacentPage(direction);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Tab") {
    event.preventDefault();
    return;
  }
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.target.closest("input, textarea, select, canvas") || event.target.isContentEditable) return;

  event.preventDefault();
  navigateWithKeyboard(event.key === "ArrowLeft" ? -1 : 1);
});

function updatePageDragPreview(drag) {
  const direction = drag.deltaX < 0 ? 1 : -1;
  if (drag.previewDirection !== direction) {
    drag.preview?.remove();
    const pages = [aboutMedia, ...orderedProjects];
    const currentIndex = aboutLink.getAttribute("aria-pressed") === "true"
      ? 0 : pages.findIndex((project) => project.id === activeProjectId);
    const target = pages[(currentIndex + direction + pages.length) % pages.length];
    const template = document.createElement("template");
    template.innerHTML = target === aboutMedia
      ? aboutPageMarkup() : projectPageMarkup(target, target.video ? -1 : 0);
    drag.preview = template.content.firstElementChild;
    drag.preview.classList.add("page-drag-preview");
    drag.preview.setAttribute("aria-hidden", "true");
    drag.preview.setAttribute("inert", "");
    drag.preview.querySelectorAll("video").forEach((video) => {
      video.removeAttribute("autoplay");
      video.pause();
    });
    projectView.append(drag.preview);
    paintSourcePlaceholders(drag.preview);
    drag.previewDirection = direction;
  }
  drag.preview.style.translate = `${direction * window.innerWidth + drag.deltaX}px 0`;
  // It sits where it will come to rest once dropped, so it doesn't jump into place: in the middle of the view's
  // minimum height when it is shorter (desktop), at the top where pages are taller than the screen (phones, tablets).
  // A page opens at its top (replaceProjectView), so it is held there however far the current one is scrolled.
  const minHeight = parseFloat(getComputedStyle(projectView).minHeight) || 0;
  const restingTop = Math.max(0, minHeight - drag.preview.getBoundingClientRect().height) / 2;
  drag.preview.style.setProperty("--page-preview-top", `${restingTop + window.scrollY}px`);
  if (window.scrollY > 0) {
    carryTopline(drag.page, topInView(drag.page));
    carryTopline(drag.preview, restingTop);
  }
}

// The whole page can be dragged sideways to the previous or next one: with the mouse, or a finger on touch screens.
// Not from the gallery (it scrolls by itself), the media or the toys, which take their own drags.
const PAGE_DRAG_SKIP = ".gallery-shell, .hero-frame, .toy-widget, .about-room";
// How far the page must be dragged for the next one to come in when it is let go.
const PAGE_DRAG_DISTANCE = 72;

// The page a drag starting there would move, or null when it can't start there, or not right now.
function draggablePage(target, clientY) {
  const bounds = projectView.getBoundingClientRect();
  if (clientY < bounds.top || clientY > bounds.bottom || target.closest(".topline, .project-dock")) return null;
  if (projectView.querySelector(".page-outgoing")) return null;
  const page = projectView.querySelector(":scope > .page-entering") ?? projectView.firstElementChild;
  if (!page || page.getAnimations().some((animation) => animation.playState === "running")) return null;
  return page;
}

function movePageDrag(deltaX) {
  pageDrag.moved = true;
  pageDrag.deltaX = deltaX;
  pageDrag.page.style.setProperty("--drag-offset", `${deltaX}px`);
  pageDrag.page.style.translate = `${deltaX}px 0`;
  updatePageDragPreview(pageDrag);
  projectView.classList.add("is-pointer-dragging");
  window.getSelection()?.removeAllRanges();
}

document.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "mouse" || event.button !== 0 || event.target.closest(`button, a, ${PAGE_DRAG_SKIP}`)) return;
  const page = draggablePage(event.target, event.clientY);
  if (!page) return;
  page.classList.remove("page-entering");
  pageDrag = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, deltaX: 0, moved: false, page };
  projectView.setPointerCapture(event.pointerId);
});


projectView.addEventListener("pointermove", (event) => {
  if (!pageDrag || event.pointerId !== pageDrag.pointerId) return;
  const deltaX = event.clientX - pageDrag.startX;
  const deltaY = event.clientY - pageDrag.startY;

  if (!pageDrag.moved && Math.abs(deltaY) > Math.abs(deltaX) + 8) {
    if (projectView.hasPointerCapture(event.pointerId)) projectView.releasePointerCapture(event.pointerId);
    pageDrag = null;
    return;
  }
  if (!pageDrag.moved && Math.abs(deltaX) < 7) return;

  movePageDrag(deltaX);
  event.preventDefault();
});

// Lets the page go: past the distance (or flung, on touch screens) the next one comes in, otherwise both slide back.
function endPageDrag(moveOn) {
  const drag = pageDrag;
  pageDrag = null;
  projectView.classList.remove("is-pointer-dragging");
  if (drag.pointerId !== undefined && projectView.hasPointerCapture(drag.pointerId)) projectView.releasePointerCapture(drag.pointerId);
  if (!drag.moved) return;

  if (moveOn) {
    pendingPagePreview = drag.preview;
    if (selectAdjacentProject(drag.deltaX < 0 ? 1 : -1)) return;
    pendingPagePreview = null;
  }

  drag.page.classList.add("page-returning");
  drag.page.style.translate = "0px 0px";
  if (drag.preview) {
    drag.preview.classList.add("page-returning");
    drag.preview.style.translate = `${drag.previewDirection * window.innerWidth}px 0`;
  }
  window.setTimeout(() => {
    drag.preview?.remove();
    drag.page.classList.remove("page-returning");
    drag.page.style.removeProperty("translate");
    drag.page.style.removeProperty("--drag-offset");
    // Unless another change has started meanwhile: it needs them.
    if (!pageDrag?.moved && !projectView.querySelector(".page-outgoing")) releaseTopline();
  }, 220);
}

function finishPageDrag(event, cancelled = false) {
  if (!pageDrag || event.pointerId !== pageDrag.pointerId) return;
  endPageDrag(!cancelled && Math.abs(pageDrag.deltaX) >= PAGE_DRAG_DISTANCE);
}

projectView.addEventListener("pointerup", (event) => finishPageDrag(event));
projectView.addEventListener("pointercancel", (event) => finishPageDrag(event, true));
projectView.addEventListener("lostpointercapture", (event) => finishPageDrag(event, true));
window.addEventListener("blur", () => {
  if (pageDrag) endPageDrag(false);
});

// Touch screens: the page follows a sideways swipe (see swipeAxis).
let pageSwipeCandidate = null;

projectView.addEventListener("touchstart", (event) => {
  // A second finger: a pinch, not a swipe.
  if (event.touches.length > 1) {
    pageSwipeCandidate = null;
    if (pageDrag?.touchId !== undefined) endPageDrag(false);
    return;
  }
  if (pageDrag) return;
  const touch = event.changedTouches[0];
  if (!swipeCanStart(touch) || event.target.closest(PAGE_DRAG_SKIP)) return;
  const page = draggablePage(event.target, touch.clientY);
  if (!page) return;
  pageSwipeCandidate = { touchId: touch.identifier, startX: touch.clientX, startY: touch.clientY, deltaX: 0, moved: false, page, samples: [] };
}, { passive: true });

projectView.addEventListener("touchmove", (event) => {
  const candidate = pageSwipeCandidate;
  if (candidate) {
    const touch = findTouch(event, candidate.touchId);
    if (!touch) return;
    const axis = swipeAxis(event, candidate, touch);
    if (!axis) return;
    pageSwipeCandidate = null;
    if (axis !== "x" || pageDrag || draggablePage(event.target, candidate.startY) !== candidate.page) return;
    candidate.page.classList.remove("page-entering");
    pageDrag = candidate;
  }
  if (pageDrag?.touchId === undefined) return;
  const touch = findTouch(event, pageDrag.touchId);
  if (!touch) return;
  if (event.cancelable) event.preventDefault();
  trackSwipe(pageDrag, event, touch);
  movePageDrag(touch.clientX - pageDrag.startX);
}, { passive: false });

function endPageSwipe(event) {
  if (pageSwipeCandidate && findTouch(event, pageSwipeCandidate.touchId)) pageSwipeCandidate = null;
  if (pageDrag?.touchId === undefined) return;
  const touch = findTouch(event, pageDrag.touchId);
  if (!touch) return;
  endPageDrag(event.type === "touchend" && swipeMovesOn(pageDrag, event, touch, PAGE_DRAG_DISTANCE));
}
projectView.addEventListener("touchend", endPageSwipe);
projectView.addEventListener("touchcancel", endPageSwipe);

function syncMediaGallery(imageIndex, direction = null, automatic = false) {
  const gallery = projectView.querySelector(".gallery");
  if (!gallery) return;
  const selectedThumbnail = gallery.querySelector('.gallery-thumb[aria-pressed="true"]');
  const previousImageIndex = selectedThumbnail ? Number(selectedThumbnail.dataset.image) : null;
  gallery.querySelectorAll(".gallery-thumb").forEach((thumbnail) => {
    thumbnail.setAttribute("aria-pressed", String(Number(thumbnail.dataset.image) === imageIndex));
  });
  if (previousImageIndex === imageIndex) return;
  gallery.dispatchEvent(new CustomEvent("gallery-reveal", { detail: { imageIndex, previousImageIndex, direction, automatic } }));
}

function selectMediaImage(project, imageIndex, resetNavigation = true, preparedImage = null) {
  if (resetNavigation) { pendingHeroDirection = null; pendingHeroIndex = null; }
  const currentFrame = projectView.querySelector(".hero-frame");
  currentFrame.dispatchEvent(new Event("hero-dispose"));
  currentFrame.querySelector("video")?.pause();
  activeImageIndex = imageIndex;
  const template = document.createElement("template");
  template.innerHTML = renderHeroMarkup(project, imageIndex);
  const newFrame = template.content.firstElementChild;
  const newImage = newFrame.querySelector("img.hero-image");
  if (preparedImage && newImage && preparedImage.src === newImage.src) {
    preparedImage.className = newImage.className;
    preparedImage.alt = newImage.alt;
    preparedImage.removeAttribute("style");
    preparedImage.removeAttribute("aria-hidden");
    newImage.replaceWith(preparedImage);
  }
  currentFrame.replaceWith(newFrame);
  enableHeroDrag(newFrame);
  syncMediaGallery(imageIndex);
}

// Browsing the thumbnails is taking control too: the slideshow stops (it would otherwise scroll the thumbnails away
// under the visitor's hand). Using the video's own controls is not, and playing a mini-game only pauses it.
projectView.addEventListener("pointerdown", (event) => {
  if (event.target instanceof Element && event.target.closest(".gallery-shell")) mediaAutoplayStopped = true;
}, true);
projectView.addEventListener("wheel", (event) => {
  if (event.target instanceof Element && event.target.closest(".gallery")) mediaAutoplayStopped = true;
}, { capture: true, passive: true });

// Hovering a link in the text to one of the media lights up that media's thumbnails in the strip, to show where the
// link leads.
function highlightLinkedThumbnails(mediaLink, on) {
  const gallery = mediaLink.closest(".project-layout")?.querySelector(".gallery");
  gallery?.querySelectorAll(`.gallery-thumb[data-image="${mediaLink.dataset.showMedia}"]`)
    .forEach((thumbnail) => thumbnail.classList.toggle("is-link-target", on));
}
projectView.addEventListener("pointerover", (event) => {
  const mediaLink = event.target instanceof Element && event.target.closest("[data-show-media]");
  if (mediaLink && !mediaLink.contains(event.relatedTarget)) highlightLinkedThumbnails(mediaLink, true);
});
projectView.addEventListener("pointerout", (event) => {
  const mediaLink = event.target instanceof Element && event.target.closest("[data-show-media]");
  if (mediaLink && !mediaLink.contains(event.relatedTarget)) highlightLinkedThumbnails(mediaLink, false);
});

projectView.addEventListener("click", (event) => {
  // A link in the text to one of the media does what its thumbnail does: the copy nearest the middle of the strip, as
  // the strip repeats its thumbnails.
  const mediaLink = event.target.closest("[data-show-media]");
  if (mediaLink) {
    const gallery = mediaLink.closest(".project-layout")?.querySelector(".gallery");
    if (!gallery) return;
    const bounds = gallery.getBoundingClientRect();
    const offMiddle = (thumbnail) => { const rect = thumbnail.getBoundingClientRect(); return Math.abs(rect.left + rect.width / 2 - bounds.left - bounds.width / 2); };
    [...gallery.querySelectorAll(`.gallery-thumb[data-image="${mediaLink.dataset.showMedia}"]`)]
      .sort((a, b) => offMiddle(a) - offMiddle(b))[0]?.click();
    // In one column (phones, tablets) the media may have scrolled out of sight above the text: the page goes back up to it.
    const mediaTop = mediaLink.closest(".project-layout").querySelector(".hero-frame").getBoundingClientRect().top;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (mediaTop < 0) {
      holdDockAside();
      window.scrollBy({ top: mediaTop - 16, behavior: reducedMotion ? "instant" : "smooth" });
    }
    return;
  }
  const mediaButton = event.target.closest("[data-media-direction]");
  if (mediaButton) {
    mediaButton.closest(".hero-frame").dispatchEvent(new CustomEvent("hero-navigate", {
      detail: { direction: Number(mediaButton.dataset.mediaDirection) },
    }));
    return;
  }
  const directionButton = event.target.closest("[data-gallery-direction]");
  if (directionButton) {
    const gallery = projectView.querySelector(".gallery");
    gallery.dispatchEvent(new CustomEvent("gallery-nudge", {
      detail: { direction: Number(directionButton.dataset.galleryDirection) },
    }));
    return;
  }

  const button = event.target.closest("[data-image]");
  if (!button) return;
  const project = projects.find((item) => item.id === activeProjectId);
  if (!project) return;
  const imageIndex = Number(button.dataset.image);
  const currentIndex = activeImageIndex;
  mediaAutoplayStopped = true;
  if (imageIndex === currentIndex) return;
  const gallery = button.closest(".gallery");
  const bounds = gallery.getBoundingClientRect();
  const center = (element) => { const rect = element.getBoundingClientRect(); return rect.left + rect.width / 2; };
  const viewportCenter = bounds.left + bounds.width / 2;
  const activeCenters = [...gallery.querySelectorAll('.gallery-thumb[aria-pressed="true"]')].map(center);
  const reference = activeCenters.reduce((nearest, value) => Math.abs(value - viewportCenter) < Math.abs(nearest - viewportCenter) ? value : nearest, activeCenters[0] ?? viewportCenter);
  projectView.querySelector(".hero-frame").dispatchEvent(new CustomEvent("hero-navigate", {
    detail: { direction: center(button) < reference ? -1 : 1, imageIndex },
  }));
});

// Phones on their side are too short to keep the dock over the page: it steps aside as the page is scrolled down, and
// comes back when it is scrolled up, at either end of the page (so after a page change too) or when the keyboard
// reaches it. The distances let a finger settle without making it come and go.
const sidewaysPhoneMedia = window.matchMedia("(max-width: 1180px) and (max-height: 540px) and (orientation: landscape)");
const projectDock = document.querySelector(".project-dock");
let dockLastY = window.scrollY;
// Where the page last changed direction.
let dockTurnY = dockLastY;
let dockHeldAside = false;
function updateDock() {
  const end = document.documentElement.scrollHeight - window.innerHeight;
  // Held within the page: an iPhone's bounce at either end isn't a change of direction.
  const y = Math.max(0, Math.min(window.scrollY, end));
  if ((y - dockLastY) * (dockLastY - dockTurnY) < 0) dockTurnY = dockLastY;
  dockLastY = y;
  if (!sidewaysPhoneMedia.matches || y <= 8 || y >= end - projectDock.offsetHeight) showDock();
  else if (y - dockTurnY > 12) pageRoot.classList.add("is-dock-hidden");
  else if (dockTurnY - y > 40 && !dockHeldAside) showDock();
}
function showDock() {
  pageRoot.classList.remove("is-dock-hidden");
}
// The page goes up by itself, to show a media: the dock stays out of its way until the reader scrolls again.
function holdDockAside() {
  if (!sidewaysPhoneMedia.matches) return;
  dockHeldAside = true;
  pageRoot.classList.add("is-dock-hidden");
}
for (const type of ["touchstart", "wheel", "keydown"]) window.addEventListener(type, () => {
  if (!dockHeldAside) return;
  dockHeldAside = false;
  dockTurnY = dockLastY;
}, { passive: true });
window.addEventListener("scroll", updateDock, { passive: true });
sidewaysPhoneMedia.addEventListener("change", updateDock);
projectDock.addEventListener("focusin", (event) => { if (event.target.matches(":focus-visible")) showDock(); });

// Phones and tablets: the picture on the whole screen, from the button in its corner. Real full screen where the browser
// allows it for any element (not on iPhones: there the layer covers the window). A tap anywhere, Escape or the phone's
// Back closes it: opening it adds a step to the history, at the same address, which Back takes away.
function openMediaLightbox(opener) {
  const source = opener.closest(".hero-frame")?.querySelector("img.hero-image");
  if (!source || mediaLightbox) return;
  // Taking control: the slideshow stops.
  mediaAutoplayStopped = true;
  const element = document.createElement("div");
  element.className = "media-lightbox";
  element.setAttribute("role", "dialog");
  element.setAttribute("aria-modal", "true");
  element.setAttribute("aria-label", source.alt);
  element.innerHTML = `<img class="media-lightbox-image" alt="" />
    <button class="media-lightbox-close" type="button" aria-label="Close full screen"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg></button>`;
  const image = element.querySelector(".media-lightbox-image");
  image.src = source.currentSrc || source.src;
  image.alt = source.alt;
  element.addEventListener("click", () => closeMediaLightbox());
  element.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMediaLightbox();
    // The arrow keys would change the page underneath.
    if (event.key === "Escape" || event.key === "ArrowLeft" || event.key === "ArrowRight") event.preventDefault();
  });
  // One finger doesn't scroll the page underneath; two still zoom, and once zoomed in, one moves around.
  element.addEventListener("touchmove", (event) => {
    if (event.touches.length === 1 && (window.visualViewport?.scale ?? 1) <= 1.01 && event.cancelable) event.preventDefault();
  }, { passive: false });
  element.addEventListener("wheel", (event) => event.preventDefault(), { passive: false });
  document.body.append(element);
  mediaLightbox = { element, opener, fullscreen: false };
  history.pushState({ mediaLightbox: true }, "");
  element.querySelector(".media-lightbox-close").focus({ preventScroll: true });
  const enterFullscreen = element.requestFullscreen ?? element.webkitRequestFullscreen;
  if (enterFullscreen && (document.fullscreenEnabled ?? document.webkitFullscreenEnabled)) {
    try { Promise.resolve(enterFullscreen.call(element)).catch(() => {}); } catch {}
  }
}

// fromHistory: Back has already taken its history step away.
function closeMediaLightbox(fromHistory = false) {
  if (!mediaLightbox) return;
  const { element, opener } = mediaLightbox;
  mediaLightbox = null;
  if ((document.fullscreenElement ?? document.webkitFullscreenElement) === element) {
    try { Promise.resolve((document.exitFullscreen ?? document.webkitExitFullscreen).call(document)).catch(() => {}); } catch {}
  }
  if (!fromHistory && history.state?.mediaLightbox) history.back();
  if (opener.isConnected) opener.focus({ preventScroll: true });
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    element.remove();
    return;
  }
  element.classList.add("is-closing");
  element.addEventListener("animationend", (event) => { if (event.target === element) element.remove(); });
  window.setTimeout(() => element.remove(), 400);
}

projectView.addEventListener("click", (event) => {
  const opener = event.target instanceof Element && event.target.closest(".hero-fullscreen");
  if (opener) openMediaLightbox(opener);
});
// Leaving full screen by the browser's own means (Back on Android, Escape) closes the picture too.
for (const type of ["fullscreenchange", "webkitfullscreenchange"]) document.addEventListener(type, () => {
  if (!mediaLightbox) return;
  if ((document.fullscreenElement ?? document.webkitFullscreenElement) === mediaLightbox.element) mediaLightbox.fullscreen = true;
  else if (mediaLightbox.fullscreen) closeMediaLightbox();
});
// Registered before renderPageFromUrl, which then finds the same page still shown.
window.addEventListener("popstate", () => closeMediaLightbox(true));

// Back, Forward or an address typed by hand. One move can fire both events: the second finds its page already shown.
function renderPageFromUrl(event) {
  // Still loading: initializePortfolio opens the address itself.
  if (!projectView.firstElementChild) return;
  const project = projectFromUrl();
  const shownProject = aboutLink.getAttribute("aria-pressed") === "true" ? undefined : projects.find((item) => item.id === activeProjectId);
  if (project === shownProject) return updatePageUrl(project || aboutMedia);
  // A phone's own swipe back has already slid the page in: it isn't slid a second time.
  const animateTransition = !event.hasUAVisualTransition;
  if (project) {
    const direction = projectNavigationDirection(project);
    renderProject(project, project.video ? -1 : 0, 0, animateTransition, direction);
  } else renderAbout(-1, animateTransition);
}
// A page opens at its top, also through Back (see replaceProjectView).
history.scrollRestoration = "manual";
window.addEventListener("hashchange", renderPageFromUrl);
window.addEventListener("popstate", renderPageFromUrl);
// Crossing the mini-games' limit (a window resized past 1180px, a pointer changing) redraws the open project in place,
// so its title gains or loses its game straight away.
miniGamesMedia.addEventListener("change", () => {
  if (aboutLink.getAttribute("aria-pressed") === "true") return;
  const project = projects.find((item) => item.id === activeProjectId);
  if (project) renderProject(project, activeImageIndex, projectView.querySelector(".gallery")?.scrollLeft ?? 0, false);
});
document.querySelector(".wordmark").addEventListener("click", (event) => {
  event.preventDefault();
  if (finishActivePageTransition || pageDrag || mediaDragActive
    || aboutLink.getAttribute("aria-pressed") === "true") return;
  renderAbout(-1);
});

async function initializePortfolio() {
  const language = document.documentElement.lang.toLowerCase().split("-")[0] || "en";
  await Promise.all([...projects, aboutMedia].map(async (project) => {
    const folder = project === aboutMedia ? "aboutme" : project.folder.replace(/\/img$/, "");
    const response = await fetch(`Assets/${folder}/content.json`, { cache: "no-cache" });
    if (!response.ok) throw new Error(`Assets/${folder}/content.json: HTTP ${response.status}`);
    const translations = await response.json();
    const content = translations[language];
    if (project === aboutMedia) {
      if (!content || !["title1", "title2", "texte"].every(key => typeof content[key] === "string")) {
        throw new Error(`Contenu JSON invalide ou langue absente : ${folder}/${language}`);
      }
      Object.assign(project, content, { title: content.title1 });
      return;
    }
    if (!content || typeof content.title !== "string" || typeof content.context !== "string"
      || !Array.isArray(content.tags) || !Array.isArray(content.sections)
      || !content.sections.every(section => typeof section.title === "string" && typeof section.content === "string")
      || (content.facts !== undefined && (typeof content.facts !== "object" || content.facts === null
        || !Object.entries(content.facts).every(([key, value]) => key in projectFactLabels && typeof value === "string")))
      || (content.factsShort !== undefined && (typeof content.factsShort !== "object" || content.factsShort === null
        || !Object.entries(content.factsShort).every(([key, value]) => key in projectFactLabels && typeof value === "string")))) {
      throw new Error(`Contenu JSON invalide ou langue absente : ${folder}/${language}`);
    }
    project.title = content.title;
    project.tags = content.tags;
    project.context = content.context;
    project.facts = content.facts;
    project.factsShort = content.factsShort;
    project.sections = content.sections;
    project.titleToy = content.titleToy;
    project.titleCube = content.titleCube;
  }));
  renderProjectRail();
  measureHeadingFits();
  const initialProject = projectFromUrl();
  if (initialProject) {
    renderProject(initialProject);
    endIntro();
  } else {
    renderAbout();
    playIntro(projectView.firstElementChild);
  }
}

initializePortfolio().catch((error) => console.error("Impossible de charger les contenus JSON", error));
