const add = document.getElementById("addItem");
const formId = document.querySelector("#shoppingForm");
const header = document.querySelector(".headerContainer");
const clearButton = document.querySelector("#clearButton");
const inputFilter = document.querySelector("#filter");
let editModeEnabled = false;

// Display Filter and clear all button only if items exists
window.addEventListener("load", () => {
  getItemsfromStorageAndDisplay();
  displayFilterAndClear();
});
//Create Button
function createButton() {
  const uniqueId = Date.now().toString(36) + Math.random().toString(36);
  const button = document.createElement("button");
  button.textContent = "X";
  button.className = "remove_button";
  button.id = uniqueId;
  return button;
}
// create new li element
function createNewLiElement(item) {
  const newNode = document.createElement("li");
  newNode.className = "list_item";
  newNode.textContent = item;
  return newNode;
}
//Form Data process
function onsubmit(e) {
  e.preventDefault();
  const inputElement = document.querySelector("#itemInput");

  let inputValue = null;
  const formData = new FormData(e.target);
  for (let [key, value] of formData.entries()) {
    inputValue = value.trim();
  }
  if (!inputValue) {
    alert("Enter item");
    return;
  }
  const duplicate = amIDuplicate(inputValue);
  if (duplicate) {
    alert(`${inputValue} already in list`);
    inputElement.value = "";
    return;
  }
  if (editModeEnabled) {
    const editNode = document.querySelector(".li_edit_text_color");
    addItemToLS(editNode.firstChild.nodeValue, inputValue);
    editNode.firstChild.nodeValue = inputValue;
    removeEditFlag();
    add.textContent = "Add";
  } else {
    addItemToLS(inputValue);
    displayItemsInDOM(inputValue);
  }
  inputElement.value = "";
  editModeEnabled = false;
}

//Add: Item to Local storage
function addItemToLS(item = null, newValue = null) {
  let localStorageListItems = getItemsFromStorage();
  if (editModeEnabled) {
    for (let i = 0; i < localStorageListItems.length; i++) {
      if (
        localStorageListItems[i].trim().toLowerCase() ===
        item.trim().toLowerCase()
      ) {
        localStorageListItems[i] = newValue;
        break;
      }
    }
  } else {
    localStorageListItems.push(item);
  }
  localStorage.setItem("items", JSON.stringify(localStorageListItems));
}

//get items from localstorage
function getItemsFromStorage() {
  const items = localStorage.getItem("items");
  return items ? JSON.parse(items) : [];
}

//Display from storage
function getItemsfromStorageAndDisplay() {
  const items = getItemsFromStorage();
  items.forEach((item) => {
    displayItemsInDOM(item);
  });
}

//Display item in DOM
function displayItemsInDOM(item) {
  const listNode = document.getElementById("list");
  const newNode = createNewLiElement(item);
  const button = createButton();
  button.addEventListener("click", (e) => deleteItem(newNode));
  newNode.appendChild(button);
  newNode.addEventListener("click", (e) => editItem(e));
  listNode.appendChild(newNode);
  displayFilterAndClear();
}

//Remove edit flag after edit
function removeEditFlag() {
  const list = document.querySelectorAll(".list_item");

  list.forEach((listItem) => {
    listItem.classList.remove("li_edit_text_color");
  });
}
//Edit item
function editItem(item) {
  if (item.target !== item.currentTarget) return;
  removeEditFlag();
  item.target.classList.add("li_edit_text_color");
  //set input value  and focus
  const inputElement = document.querySelector("#itemInput");
  inputElement.value = item.currentTarget.firstChild.nodeValue.trim();
  inputElement.focus();
  //change button to update
  add.textContent = "Update";
  editModeEnabled = true;
}

//Delete items from Local storage and in page
function deleteItem(item) {
  const lsList = getItemsFromStorage();
  const listText = item.firstChild.nodeValue.trim();
  const newLsList = lsList.filter(
    (lsitem) => lsitem.toLowerCase().trim() !== listText.toLowerCase().trim(),
  );

  localStorage.setItem("items", JSON.stringify(newLsList));
  item.remove();
  if (newLsList && newLsList.length === 0) displayFilterAndClear();
}
//Removes all the li items
clearButton.addEventListener("click", (e) => {
  const listItems = document.querySelector("#list");
  listItems.innerHTML = "";
  localStorage.clear();
  displayFilterAndClear();
});

// check for duplicate
function amIDuplicate(item) {
  const lsList = getItemsFromStorage();
  let isDuplicateItem = false;

  lsList.forEach((lsitem) => {
    if (lsitem.toLowerCase().trim() === item.toLowerCase().trim()) {
      isDuplicateItem = true;
    }
  });
  return isDuplicateItem;
}

//Check if list have items
const checkItemsExists = () => {
  const listItems = getItemsFromStorage();
  return listItems && listItems.length ? listItems.length : 0;
};

// Display or Hide Filter search and clear all button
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
