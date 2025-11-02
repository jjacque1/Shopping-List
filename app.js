let itemInput = document.getElementById("itemInput");
let addItembtn = document.getElementById("addItembtn");
let shoppingList = document.getElementById("shoppingList");
let cartList = document.getElementById("cartList")

function addItem() {
  let itemText = itemInput.value;

  if (itemText === "") {
    alert("Please enter an item");
    return;
  }

  let newProduct = document.createElement("li");
  newProduct.innerHTML = `${itemText}   <button class="add-to-cart">Add to Cart</button> <button class="add-to-cart">Remove</button>`;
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

shoppingList.addEventListener("click", () => {
    
})
