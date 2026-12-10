// The only JavaScript in the project. About twenty lines, nothing else.
// The form sends itself into the hidden frame, so the page stays where it is
// and the visitor only sees a thank-you line.

var form = document.getElementById("wish-form");
var thanks = document.getElementById("thanks");

form.addEventListener("submit", function (event) {
  var text = document.getElementById("wish-text").value.trim();

  if (text === "") {
    event.preventDefault();            // nothing written: nothing to send
    return;
  }

  thanks.hidden = false;               // the answer is on its way

  // Empty the two fields a moment later, after the browser has sent them.
  setTimeout(function () {
    form.reset();
  }, 1000);
});
