export function initHandTracking(onData) {
  const video = document.getElementById("video");
  let lastX = 0;

  const hands = new Hands({
    locateFile: file =>
      `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
  });

  hands.setOptions({
    maxNumHands: 1,
    minDetectionConfidence: 0.7,
    minTrackingConfidence: 0.7
  });

  hands.onResults(results => {
    if (!results.multiHandLandmarks) return;

    const h = results.multiHandLandmarks[0];
    const thumb = h[4];
    const index = h[8];
    const palm = h[0];

    const pinch = Math.hypot(
      thumb.x - index.x,
      thumb.y - index.y
    );

    const openness = index.y < palm.y ? "OPEN" : "CLOSED";
    const speed = Math.abs(palm.x - lastX);
    lastX = palm.x;

    onData({ pinch, openness, speed });
  });

  const cam = new Camera(video, {
    onFrame: async () => {
      await hands.send({ image: video });
    },
    width: 640,
    height: 480
  });

  cam.start();
}
