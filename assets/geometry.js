const applet = document.querySelector(".applet");
const button = applet.querySelector("button");
const preview = applet.querySelector("img");
const viewer = applet.querySelector(".applet-view");
const status = applet.querySelector(".applet-status");

button.addEventListener("click", () => {
  button.disabled = true;
  status.textContent = "Loading GeoGebra…";

  const script = document.createElement("script");
  script.src = "https://www.geogebra.org/apps/deployggb.js";
  const showError = () => {
    window.clearTimeout(timeout);
    status.textContent = "The player could not load. Download the project to open it in GeoGebra.";
    viewer.hidden = true;
  };
  const timeout = window.setTimeout(showError, 20000);

  script.addEventListener("load", () => {
    try {
      const player = new window.GGBApplet({
        appName: "classic",
        filename: new URL(applet.dataset.file, window.location.href).href,
        width: 989,
        height: 477,
        scaleContainerClass: "applet-view",
        showToolBar: false,
        showMenuBar: false,
        showAlgebraInput: false,
        enableLabelDrags: false,
        appletOnLoad() {
          window.clearTimeout(timeout);
          status.textContent = "";
          button.hidden = true;
          preview.hidden = true;
          viewer.hidden = false;
        }
      }, true);
      player.inject(viewer);
    } catch {
      showError();
    }
  });
  script.addEventListener("error", showError);
  document.head.append(script);
}, { once: true });
