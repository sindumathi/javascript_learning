const add = document.getElementById("addItem");
add.addEventListener("click", () => addItem());
const header = document.querySelector(".headerContainer");

//Form Data process
const formId = document.querySelector("#shoppingForm");
// console.log("form", form);
//listening to form Submit
const onsubmit = (e) => {
  e.preventDefault();
  console.log("submited", e.target);
  const formData = new FormData(e.target);
  for (let [key, value] of formData.entries()) {
    console.log(`key: ${key}, value: ${value}`);
  }
};
const form = formId.addEventListener("submit", onsubmit);
header.addEventListener("dblclick", (e) => {
  console.log("dbl click");
  e.target.style.color = "green";
});
header.addEventListener("click", (e) => {
  console.log("clicked");
  e.target.style.color = "red";
  e.target.style.backgroundColor = "goldenrod";
});
function addItem() {
  const uniqueId = Date.now().toString(36) + Math.random().toString(36);
  const input = document.getElementById("itemInput");
  const itemValue = input.value.trim();
  const listNode = document.getElementById("list");
  const newNode = document.createElement("li");
  newNode.textContent = itemValue;
  const button = document.createElement("button");
  button.textContent = "X";
  button.className = "remove_button";
  button.id = uniqueId;
  button.addEventListener("click", () => newNode.remove());
  newNode.appendChild(button);
  listNode.appendChild(newNode);
  //input.value = "";

  // this is for testing
}
