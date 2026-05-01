# 🎨 Clicker

A fun and interactive **mouse click animation project** built using **HTML, CSS, and JavaScript**. Every click on the screen generates a colorful animated element at the cursor position.

---

## 🚀 Features

* 🖱️ Click anywhere to generate effects
* 🌈 Random color generation from predefined palette
* 🔵 Circular animation effect (CSS styled)
* ⏱️ Auto remove elements after 5 seconds
* 🎯 Follows exact mouse click position
* 💡 Lightweight and smooth performance

---

## 🧠 How It Works

* On every `click` event on the document body:

  * A new `<div>` element is created dynamically
  * It is positioned at the mouse coordinates (`clientX`, `clientY`)
  * A random color is selected from an array
  * The element is styled as a circle (via CSS class)
  * After 5 seconds, the element is automatically removed

---

## 🛠 Tech Stack

* HTML5
* CSS3
* JavaScript (DOM manipulation, Events)

---

## 🎯 Core Logic

* `addEventListener("click")` detects user clicks
* `document.createElement()` creates new elements dynamically
* `Math.random()` selects random colors
* `setTimeout()` removes elements after delay
* Absolute positioning for precise placement

---

## 🎨 Color System

A predefined array of colors is used:

* red, blue, green, purple, yellow, pink, orange, skyblue, brown, etc.

Each click randomly selects one color for visual variety.

---

## 📸 Preview

(Add screenshot or GIF of click effect here)

---

## 💡 What I Learned

* DOM manipulation in real time
* Event handling (mouse events)
* Dynamic element creation and removal
* CSS positioning and animation concepts
* Randomization in JavaScript

---

## 🔮 Future Improvements

* Add particle explosion animation
* Add sound effects on click
* Add different shapes (stars, hearts, etc.)
* Add mobile touch support optimization
* Add smooth fade-out animation

---

⭐ If you like this project, consider giving it a star!
