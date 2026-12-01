/* ==========================================================
   login.js  -  checks the login form, then lets the user in
   ----------------------------------------------------------
   What it does, step by step:
   0. The user first picks "Member" or "Librarian" with the two buttons.
   1. When the user leaves a field, it checks that field.
   2. When the user clicks "Log in", it checks both fields.
   3. If something is wrong, it writes a message under the field
      and stops the form from being sent.
   4. If everything is fine, it either:
        - DEMO_MODE = true  : opens the member or librarian pages (the chosen button) directly
        - DEMO_MODE = false : sends the form to the server (the form's "action")
   ========================================================== */

(function () {
  // ---------- Settings you can change ----------
  var DEMO_MODE = true;                    // set to false once your backend is ready
  var MEMBER_PAGE = "member.html";         // where members go after logging in
  var LIBRARIAN_PAGE = "librarian.html";   // where librarians go after logging in

  var MESSAGES = {                         // the texts shown under the fields
    required: "This field is required.",
    email: "Enter a valid email address.",
    password: "Password must be at least 8 characters."
  };

  // ---------- Find the form (stop quietly on pages without it) ----------
  var form = document.getElementById("login-form");
  if (!form) return;

  // Only the email and password boxes are checked (the role buttons always have a choice).
  var allInputs = form.querySelectorAll('input[type="email"], input[type="password"]');

  // ---------- Check one field ----------
  // Returns true when the field is fine, false when it has a problem.
  function checkField(input) {
    var text = input.value.trim();
    var problem = "";

    if (text === "") {
      problem = MESSAGES.required;
    } else if (input.type === "email" && !looksLikeEmail(text)) {
      problem = MESSAGES.email;
    } else if (input.type === "password" && input.value.length < 8) {
      problem = MESSAGES.password;
    }

    // Show (or clear) the message under the field.
    document.getElementById(input.id + "-error").textContent = problem;
    input.setAttribute("aria-invalid", problem ? "true" : "false");

    return problem === "";
  }

  // Simple email shape: something@something.something
  function looksLikeEmail(text) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text);
  }

  // ---------- Step 1: check each field when the user leaves it ----------
  allInputs.forEach(function (input) {
    input.addEventListener("blur", function () {
      checkField(input);
    });
  });

  // ---------- Steps 2, 3 and 4: when the form is submitted ----------
  form.addEventListener("submit", function (event) {
    var everythingIsFine = true;

    allInputs.forEach(function (input) {
      if (!checkField(input)) {
        everythingIsFine = false;
      }
    });

    // Something is wrong: stay on the page and jump to the first bad field.
    if (!everythingIsFine) {
      event.preventDefault();
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }

    // All good. In demo mode we open the pages ourselves.
    if (DEMO_MODE) {
      event.preventDefault();

      // Open the pages of the role the user picked with the buttons.
      var chosenRole = form.querySelector('input[name="role"]:checked').value;
      window.location.href = chosenRole === "librarian" ? LIBRARIAN_PAGE : MEMBER_PAGE;
    }
    // If DEMO_MODE is false we do nothing here, so the browser sends the form to the server.
  });
})();
