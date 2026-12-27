
const announcement = document.getElementById("weddingAnnouncement");
const announcementImage = announcement.querySelector("img");
const closeButton = document.getElementById("announcementClose");

let zoomLevel = 1;
let panX = 0;
let panY = 0;

let dragging = false;
let startX = 0;
let startY = 0;
let startPanX = 0;
let startPanY = 0;

let pinchStartDistance = 0;
let pinchStartZoom = 1;

// UPDATE IMAGE POSITION AND ZOOM
function updateZoom() {
  announcementImage.style.transform =
    `translate(${panX}px, ${panY}px) scale(${zoomLevel})`;
}

// RESET IMAGE
function resetZoom() {
  zoomLevel = 1;
  panX = 0;
  panY = 0;
  dragging = false;
  updateZoom();
}

// CALCULATE DISTANCE BETWEEN TWO FINGERS
function getDistance(touch1, touch2) {
  const x = touch2.clientX - touch1.clientX;
  const y = touch2.clientY - touch1.clientY;

  return Math.sqrt(x * x + y * y);
}

// OPEN FULLSCREEN
announcementImage.addEventListener("click", async () => {
  if (!document.fullscreenElement) {
    try {
      await announcement.requestFullscreen();
    } catch (error) {
      console.log("Fullscreen could not be opened.", error);
    }
  }
});

// CLOSE FULLSCREEN
closeButton.addEventListener("click", async () => {
  if (document.fullscreenElement) {
    await document.exitFullscreen();
  }
});

// RESET WHEN FULLSCREEN CLOSES
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement) {
    resetZoom();
  }
});

// DESKTOP MOUSE WHEEL ZOOM
announcementImage.addEventListener("wheel", (event) => {
  if (!document.fullscreenElement) return;

  event.preventDefault();

  if (event.deltaY < 0) {
    zoomLevel += 0.25;
  } else {
    zoomLevel -= 0.25;
  }

  zoomLevel = Math.max(1, Math.min(5, zoomLevel));

  if (zoomLevel === 1) {
    panX = 0;
    panY = 0;
  }

  updateZoom();
}, { passive: false });

// TOUCH START
announcementImage.addEventListener("touchstart", (event) => {
  if (!document.fullscreenElement) return;

  event.preventDefault();

  if (event.touches.length === 1 && zoomLevel > 1) {
    dragging = true;

    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;

    startPanX = panX;
    startPanY = panY;
  }

  if (event.touches.length === 2) {
    dragging = false;

    pinchStartDistance = getDistance(
      event.touches[0],
      event.touches[1]
    );

    pinchStartZoom = zoomLevel;
  }
}, { passive: false });

// TOUCH MOVE
announcementImage.addEventListener("touchmove", (event) => {
  if (!document.fullscreenElement) return;

  event.preventDefault();

  // MOVE IMAGE IN ANY DIRECTION
  if (event.touches.length === 1 && dragging) {
    panX = startPanX + (event.touches[0].clientX - startX);
    panY = startPanY + (event.touches[0].clientY - startY);

    updateZoom();
  }

  // PINCH TO ZOOM
  if (event.touches.length === 2) {
    const currentDistance = getDistance(
      event.touches[0],
      event.touches[1]
    );

    const scale = currentDistance / pinchStartDistance;

    zoomLevel = pinchStartZoom * scale;
    zoomLevel = Math.max(1, Math.min(5, zoomLevel));

    if (zoomLevel === 1) {
      panX = 0;
      panY = 0;
    }

    updateZoom();
  }
}, { passive: false });

// TOUCH END
announcementImage.addEventListener("touchend", (event) => {
  if (event.touches.length === 0) {
    dragging = false;
  }

  if (event.touches.length === 1 && zoomLevel > 1) {
    dragging = true;

    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;

    startPanX = panX;
    startPanY = panY;
  }

  if (event.touches.length < 2) {
    pinchStartDistance = 0;
  }
});

// DESKTOP MOUSE DRAG
announcementImage.addEventListener("pointerdown", (event) => {
  if (!document.fullscreenElement) return;
  if (event.pointerType === "touch") return;
  if (zoomLevel <= 1) return;

  dragging = true;

  startX = event.clientX;
  startY = event.clientY;

  startPanX = panX;
  startPanY = panY;

  announcementImage.setPointerCapture(event.pointerId);
});

announcementImage.addEventListener("pointermove", (event) => {
  if (!dragging || event.pointerType === "touch") return;

  panX = startPanX + (event.clientX - startX);
  panY = startPanY + (event.clientY - startY);

  updateZoom();
});

announcementImage.addEventListener("pointerup", (event) => {
  if (event.pointerType === "touch") return;

  dragging = false;

  if (announcementImage.hasPointerCapture(event.pointerId)) {
    announcementImage.releasePointerCapture(event.pointerId);
  }
});

announcementImage.addEventListener("pointercancel", () => {
  dragging = false;
});
