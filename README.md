# 🔑 Random Password Generator
## [🔗 Live Site](https://password-generator-agr.netlify.app/)

Need a quick, secure password? This site generates two completely random, 15-character passwords with just one click. 


---

## 🛠️ How I Built It

* **HTML5 & Tailwind CSS:** Built a clean, dark-themed responsive UI.
* **Vanilla JavaScript:** Wrote custom logic using standard DOM manipulation.
* **Google Fonts:** Used the 'Karla' typeface for clean typography.

---

## 💡 How It Works under the Hood

1. **The Character Bank:** I copied a massive array from Scrimba as this was their solo project - password generator, containing uppercase letters, lowercase letters, numbers, and special characters.
2. **The Event Listener:** When you click the "Generate passwords" button, the app resets the old password boxes.
3. **The Loop Logic:** A `for` loop runs 15 times, picking a random character from the array each time using `Math.random()`.
4. **The Output:** It builds two different passwords simultaneously and pushes them right into the empty display slots on the screen.