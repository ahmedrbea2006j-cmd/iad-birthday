// The only JavaScript in the project.
// It shows the wishes saved on this device, and when a wish is sent it also
// opens Ahmed's own Google Form already filled in, so the wish really reaches him.

var FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSenxKNClTZHu9IE5XAOcfikJsTHiFlwQVwfyZw5Qv56L0LPzA/viewform";

var form = document.getElementById("wish-form");
var list = document.getElementById("wish-list");

// Build one wish card and put it at the top of the list.
function addCard(wish) {
  var item = document.createElement("li");
  item.className = "wish-item";
  item.innerHTML = "<p></p><span>— </span>";
  item.firstChild.textContent = wish.text;      // textContent: the visitor's words stay words
  item.lastChild.textContent += wish.name;
  list.insertBefore(item, list.firstChild);
}

// Wishes saved earlier on this device show up as soon as the page opens.
JSON.parse(localStorage.getItem("wishes") || "[]").forEach(addCard);

// When the form is sent: show the card, save it, and open Ahmed's form filled in.
form.addEventListener("submit", function (event) {
  event.preventDefault();                        // do not reload the page

  var wish = {
    name: document.getElementById("visitor").value.trim() || "بدون اسم",
    text: document.getElementById("wish-text").value.trim()
  };
  if (wish.text === "") return;                  // nothing written, nothing to send

  addCard(wish);

  var saved = JSON.parse(localStorage.getItem("wishes") || "[]");
  saved.push(wish);
  localStorage.setItem("wishes", JSON.stringify(saved));

  // The two entry numbers are the two fields of Ahmed's form.
  var link = FORM_URL + "?usp=pp_url"
    + "&entry.2005620554=" + encodeURIComponent(wish.name)
    + "&entry.1045781291=" + encodeURIComponent(wish.text);
  window.open(link, "_blank");                   // the form opens, already filled in

  form.reset();
});
