function addNote() {
  let input = document.getElementById("noteInput");
  let text = input.value;

  if (text === "") return;

  let div = document.createElement("div");
  div.className = "note";

  div.innerHTML = `
    <p>${text}</p>
    <button onclick="this.parentElement.remove()">Delete</button>
  `;

  document.getElementById("notes").appendChild(div);

  input.value = "";
}