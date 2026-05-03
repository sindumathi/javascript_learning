const add = document.getElementById("addItem");
add.addEventListener("click", () => addItem());
const header = document.querySelector(".headerContainer");
const clearButton = document.querySelector("#clearButton");
const inputFilter = document.querySelector("#filter");
window.addEventListener("load", () => {
  const tempIdItem = document.querySelectorAll("#temp");
  tempIdItem &&
    tempIdItem.forEach((item) => {
      const uniqueId = Date.now().toString(36) + Math.random().toString(36);
      item.id = uniqueId;
      item.addEventListener("click", () => item.parentElement.remove());
    });
  displayFilterAndClear();
});
//Form Data process
const formId = document.querySelector("#shoppingForm");
const onsubmit = (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  for (let [key, value] of formData.entries()) {
    console.log(`key: ${key}, value: ${value}`);
  }
};
const displayFilterAndClear = () => {
  const itemExist = checkItemsExists();
  const filter = document.querySelector(".filterContainer");
  const clearBtn = document.querySelector(".clearButtonContainer");
  if (itemExist) {
    filter.style.display = "block";
    clearBtn.style.display = "block";
  } else {
    filter.style.display = "none";
    clearBtn.style.display = "none";
  }
};

const checkItemsExists = () => {
  const listItems = document.querySelectorAll(".list_item");
  return listItems && listItems.length ? listItems.length : 0;
};

const form = formId.addEventListener("submit", onsubmit);

//ondbl click change the header back
header.addEventListener("dblclick", (e) => {
  e.target.style.color = "goldenrod";
  e.target.style.backgroundColor = "white";
});

//Onclick changes the header color
header.addEventListener("click", (e) => {
  e.target.style.color = "white";
  e.target.style.backgroundColor = "goldenrod";
});

//Removes all the li items
clearButton.addEventListener("click", (e) => {
  const listItems = document.querySelector("#list");
  listItems.innerHTML = "";
  displayFilterAndClear();
});

//filters the list items
inputFilter.addEventListener("input", (e) => {
  const listItems = document.querySelectorAll(".list_item");
  const searchTerm = e.target.value.toLowerCase().trim();

  listItems.forEach((item) => {
    if (item.textContent.toLowerCase().indexOf(searchTerm) != -1) {
      item.style.display = "flex";
    } else {
      item.style.display = " none";
    }
  });
});
function addItem() {
  const uniqueId = Date.now().toString(36) + Math.random().toString(36);
  const input = document.getElementById("itemInput");
  const itemValue = input.value.trim();
  const listNode = document.getElementById("list");
  const newNode = document.createElement("li");
  newNode.className = "list_item";
  newNode.textContent = itemValue;
  const button = document.createElement("button");
  button.textContent = "X";
  button.className = "remove_button";
  button.id = uniqueId;
  button.addEventListener("click", () => newNode.remove());
  newNode.appendChild(button);
  listNode.appendChild(newNode);
  displayFilterAndClear();
  //input.value = "";

  // this is for testing
}

//Filter  the list items
