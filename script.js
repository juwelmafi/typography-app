const slides = document.getElementById("slides");
const slideItems = document.querySelectorAll(".slide");
let currentIndex = 0;
let selectedTextOverlay = null;

// Slider functionality

document.getElementById("next").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % slideItems.length;
  slides.style.transform = `translateX(-${currentIndex * 100}%)`;
  selectedTextOverlay = slideItems[currentIndex].querySelector(".text-overlay");
  updateToolValues();
});

document.getElementById("prev").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + slideItems.length) % slideItems.length;
  slides.style.transform = `translateX(-${currentIndex * 100}%)`;
  selectedTextOverlay = slideItems[currentIndex].querySelector(".text-overlay");
  updateToolValues();
});

// Show and update tool values

const textInput = document.getElementById("textInput");
const colorPicker = document.getElementById("colorPicker");
const fontSize = document.getElementById("fontSize");
const fontFamily = document.getElementById("fontFamily");
const addTextBtn = document.getElementById("addText");

function updateToolValues() {
  if (!selectedTextOverlay) return;
  textInput.value = selectedTextOverlay.textContent;
  colorPicker.value = rgbToHex(selectedTextOverlay.style.color || "rgb(0,0,0)");
  fontSize.value = parseInt(selectedTextOverlay.style.fontSize) || 24;
  fontFamily.value = selectedTextOverlay.style.fontFamily || "Arial";
}

function rgbToHex(rgb) {
  if (!rgb) return "#000000";
  const rgbValues = rgb.match(/\d+/g);
  if (!rgbValues) return "#000000";
  return (
    "#" +
    rgbValues.map((x) => ("0" + parseInt(x).toString(16)).slice(-2)).join("")
  );
}

textInput.addEventListener("input", () => {
  if (selectedTextOverlay) selectedTextOverlay.textContent = textInput.value;
});

colorPicker.addEventListener("input", () => {
  if (selectedTextOverlay) selectedTextOverlay.style.color = colorPicker.value;
});

fontSize.addEventListener("input", () => {
  if (selectedTextOverlay)
    selectedTextOverlay.style.fontSize = fontSize.value + "px";
});

fontFamily.addEventListener("change", () => {
  if (selectedTextOverlay)
    selectedTextOverlay.style.fontFamily = fontFamily.value;
});

// add text button

addTextBtn.addEventListener("click", () => {
  const slide = slideItems[currentIndex];
  const newText = document.createElement("div");
  newText.classList.add("text-overlay");
  newText.textContent = "New Text";
  newText.style.left = 50 + Math.floor(Math.random() * 150) + "px";
  newText.style.top = 50 + Math.floor(Math.random() * 100) + "px";
  slide.appendChild(newText);
  makeDraggable(newText);
  selectedTextOverlay = newText;
  updateToolValues();
});

// dragging

function makeDraggable(textOverlay) {
  let isDragging = false,
    offsetX = 0,
    offsetY = 0;
  textOverlay.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetX = e.offsetX;
    offsetY = e.offsetY;
    selectedTextOverlay = textOverlay;
    updateToolValues();
  });
  document.addEventListener("mousemove", (e) => {
    if (isDragging) {
      const rect = slideItems[currentIndex].getBoundingClientRect();
      textOverlay.style.left = e.clientX - rect.left - offsetX + "px";
      textOverlay.style.top = e.clientY - rect.top - offsetY + "px";
    }
  });
  document.addEventListener("mouseup", () => {
    isDragging = false;
  });
}

slideItems.forEach((slide) => {
  slide.querySelectorAll(".text-overlay").forEach(makeDraggable);
});

selectedTextOverlay = slideItems[currentIndex].querySelector(".text-overlay");
updateToolValues();
