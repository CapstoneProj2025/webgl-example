const buildUrl = "Build";

const config = {
  dataUrl: buildUrl + "/WebGLExample.data",
  frameworkUrl: buildUrl + "/WebGLExample.framework.js",
  codeUrl: buildUrl + "/WebGLExample.wasm",
  streamingAssetsUrl: "StreamingAssets",
  companyName: "My Company",
  productName: "My Game",
  productVersion: "1.0",
};

const canvas = document.getElementById("unity-canvas");
const loadingBar = document.getElementById("unity-loading-bar");
const progressBarFull = document.getElementById("unity-progress-bar-full");
const warningBanner = document.getElementById("unity-warning");

function unityShowBanner(msg, type) {
  warningBanner.style.display = "block";
  warningBanner.textContent = msg;
  warningBanner.style.color = (type === "error") ? "#ff4c4c" : "#ffb347";

  if (type !== "error") {
    setTimeout(() => {
      warningBanner.style.display = "none";
    }, 5000);
  }
}

loadingBar.style.display = "block";

createUnityInstance(canvas, config, (progress) => {
  progressBarFull.style.width = (progress * 100) + "%";
}).then((unityInstance) => {
  loadingBar.style.display = "none";
  window.unityInstance = unityInstance;
}).catch((message) => {
  unityShowBanner("Failed to load Unity WebGL build: " + message, "error");
});
