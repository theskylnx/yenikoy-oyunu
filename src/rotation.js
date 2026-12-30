// Rotation changes the viewport, never the farm or renderer.
const phoneLayout = () => !!window.YenikoyAndroid?.landscape || navigator.maxTouchPoints > 0;
let wideLock = window.YenikoyAndroid?.isLandscapeLocked?.() === true;
function rotationButton() {
  return phoneLayout() ? He("wide", wideLock ? "Otomatik döndür" : "Yatay oyna", "SlidersHorizontal", "blue") : "";
}
async function changeOrientation() {
  const enabled = !wideLock;
  try {
    if (window.YenikoyAndroid?.landscape) {
      window.YenikoyAndroid.landscape(enabled);
    } else if (enabled) {
      if (!screen.orientation?.lock) throw Error();
      if (!document.fullscreenElement && document.documentElement.requestFullscreen)
        await document.documentElement.requestFullscreen();
      await screen.orientation.lock("landscape");
    } else screen.orientation.unlock();
    wideLock = enabled;
    t0();
  } catch {
    const message = "Yatay oynamak için cihazda otomatik döndürmeyi açıp telefonu yan çevir.";
    wA("Ekran yönü", "<p>" + message + "</p>" + He("ok", "Tamam"), t0);
  }
}
function refreshLayout() {
  gs();
  harvestPointer = null;
  $P();
  if (!Ze("overlay").hidden && !document.hidden) {
    // A paused 2D canvas is cleared when its backing dimensions change.
    Vv();
  }
}
let layoutFrame = 0;
addEventListener("resize", () => {
  if (layoutFrame) cancelAnimationFrame(layoutFrame);
  layoutFrame = requestAnimationFrame(refreshLayout);
});
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement && !window.YenikoyAndroid) wideLock = false;
});
