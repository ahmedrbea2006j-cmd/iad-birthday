// The only JavaScript in the project. About twenty lines, nothing else.
// The form sends the wish to Ahmed's own Google Form: it opens that form with
// the two answers already written in, and the visitor presses Send there.

var FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSenxKNClTZHu9IE5XAOcfikJsTHiFlwQVwfyZw5Qv56L0LPzA/viewform";

var form = document.getElementById("wish-form");
var thanks = document.getElementById("thanks");

form.addEventListener("submit", function (event) {
  event.preventDefault();                          // this page stays where it is

  var name = document.getElementById("visitor").value.trim() || "بدون اسم";
  var text = document.getElementById("wish-text").value.trim();
  if (text === "") return;                         // nothing written, nothing to send

  // The two entry numbers are the two fields of Ahmed's form.
  var link = FORM_URL + "?usp=pp_url"
    + "&entry.2005620554=" + encodeURIComponent(name)
    + "&entry.1045781291=" + encodeURIComponent(text);

  window.open(link, "_blank");                     // the form opens, already filled in
  thanks.hidden = false;                           // say what just happened
  form.reset();                                    // empty the two fields
});
