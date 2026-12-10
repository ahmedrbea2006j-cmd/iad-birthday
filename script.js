// The only JavaScript in the project. About twenty lines, nothing else.
// It shows the wishes saved on this device, and saves a new one when the form is sent.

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

// When the form is sent: add the card, save it, empty the form.
form.addEventListener("submit", function (event) {
  event.preventDefault();                        // do not reload the page
  var wish = {
    name: document.getElementById("visitor").value.trim() || "بدون اسم",
    text: document.getElementById("wish-text").value.trim()
  };
  if (wish.text === "") return;                  // nothing written, nothing to save
  addCard(wish);
  var saved = JSON.parse(localStorage.getItem("wishes") || "[]");
  saved.push(wish);
  localStorage.setItem("wishes", JSON.stringify(saved));
  form.reset();
});
