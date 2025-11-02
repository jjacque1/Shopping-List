let itemInput = document.getElementById("itemInput");
let addItembtn = document.getElementById("addItembtn");
let shoppingList = document.getElementById("shoppingList");
let cartList = document.getElementById("cartList");
let cart = document.querySelector(".cart");
let addListToCart = document.getElementById("addListToCart");

function addItem() {
  let itemText = itemInput.value;

  if (itemText === "") {
    alert("Please enter an item");
    return;
  }

  let newProduct = document.createElement("li");
  newProduct.innerHTML = `${itemText}   <button class="add-to-cart">Add to Cart</button> <button class="remove">Remove</button>`;
  shoppingList.appendChild(newProduct);

  itemInput.value = "";
}

addItembtn.addEventListener("click", addItem);

itemInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addItem();
  }
});

shoppingList.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove")) {
    let itemToRemove = event.target.parentElement;
    shoppingList.removeChild(itemToRemove);
  }

  if (event.target.classList.contains("add-to-cart")) {
    let itemToMove = event.target.parentElement;
    cartList.appendChild(itemToMove);

    event.target.remove();
  }
});

cartList.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove")) {
    let itemToRemove = event.target.parentElement;
    cartList.removeChild(itemToRemove);
  }
});
