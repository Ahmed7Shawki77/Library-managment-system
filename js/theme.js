/* ==========================================================
   theme.js  -  the dark / light theme button
   ----------------------------------------------------------
   What it does:
   1. Looks for a theme the visitor chose before (saved in the browser).
   2. If there is none, it follows the visitor's device (dark or light).
   3. Puts the theme name on the <html> tag, like data-theme="dark".
      The CSS file has one set of colors for each name.
   4. When the button is clicked, it switches theme and saves the choice.

   This file is loaded inside <head> on purpose, so the right colors
   are ready before the page appears (no white flash in dark mode).
   ========================================================== */

(function () {
  var SAVE_NAME = "lms-theme";   // the name used to save the choice in the browser

  // Read the saved theme. Some browsers block storage, so we protect it with try/catch.
  function getSavedTheme() {
    try {
      return localStorage.getItem(SAVE_NAME);
    } catch (error) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(SAVE_NAME, theme);
    } catch (error) {
      // Nothing to do: the theme still works, it just will not be remembered.
    }
  }

  // Apply a theme ("light" or "dark") and update the button for screen readers.
  function showTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    var button = document.getElementById("theme-toggle");
    if (button) {
      var isDark = theme === "dark";
      button.setAttribute("aria-pressed", isDark ? "true" : "false");
      button.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    }
  }

  // Step 1 and 2: decide which theme to start with.
  var deviceIsDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  var currentTheme = getSavedTheme() || (deviceIsDark ? "dark" : "light");
  showTheme(currentTheme);

  // Step 3 and 4: wait until the page is ready, then connect the button.
  document.addEventListener("DOMContentLoaded", function () {
    showTheme(currentTheme);   // the button exists now, so update its label

    var button = document.getElementById("theme-toggle");
    if (!button) return;

    button.addEventListener("click", function () {
      currentTheme = currentTheme === "dark" ? "light" : "dark";
      showTheme(currentTheme);
      saveTheme(currentTheme);
    });
  });
})();
