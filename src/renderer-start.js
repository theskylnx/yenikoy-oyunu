// Explicit Canvas mode never requests a WebGL context or builds a 3D scene.
const forcedCanvas = new URLSearchParams(location.search).get("mode") === "2d";
let flatMode = forcedCanvas,
  flatContext;
function startRenderer() {
  initCentre();
  preparePlans();
  let view = document.getElementById("view");
  if (!flatMode) {
    try {
      const gl = view.getContext("webgl2", {
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
      if (!gl || gl.isContextLost()) throw Error("WebGL 2 kullanılamıyor");
      K6();
      W6();
      $0();
      A9();
      n9();
      c9();
      Q9();
      Y5();
      C9();
      if (gl.isContextLost()) throw Error("Grafik bağlamı kayboldu");
    } catch (error) {
      console.warn("Canvas 2D ile başlatılıyor", error.message);
      flatMode = true;
      // Once WebGL has claimed a canvas it cannot issue a 2D context.
      const replacement = view.cloneNode(false);
      view.replaceWith(replacement);
      view = replacement;
    }
  }
  if (flatMode) {
    flatContext = view.getContext("2d", { alpha: false });
    if (!flatContext) throw Error("Canvas 2D kullanılamıyor");
    initFlatWorld();
    Kt = { aspect: innerWidth / innerHeight };
    So = new Image();
    loadSatellite(So);
    initConversations();
    os = melonPositions.map(([x, z]) => ({ x, z }));
    b4 = Array.from({ length: 10 }, (_, i) => ({ x: -16 - i * 1.77 }));
    zr = farmAnimals.map((animal) => ({ ...animal }));
    Ur = {
      position: {
        set(x, y, z) {
          Object.assign(this, { x, y, z });
        },
      },
    };
  }
  document.body.dataset.mode = flatMode ? "2d" : "3d";
  document.body.dataset.fallback = String(flatMode && !forcedCanvas);
}
