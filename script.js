let cart = JSON.parse(localStorage.getItem("tasteBiteCart")) || [];

const cartButtons = document.querySelectorAll(".food-card button");

const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

cartButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const card = button.closest(".food-card");

        const name = card.querySelector("h3").innerText;
        const price = Number(
            card.querySelector("p").innerText.replace("₹", "")
        );

        const existingItem = cart.find(function(item) {
    return item.name === name;
});

if (existingItem) {
    existingItem.quantity = (existingItem.quantity || 1) + 1;
} else {
    cart.push({ name, price, quantity: 1 });
}

updateCart();
    });
});

function updateCart() {
    cartCount.innerText = cart.length;

    let total = 0;
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerText = "Your cart is empty.";
    }

    cart.forEach(function(item,index) {
       total += item.price * (item.quantity || 1);

        const product = document.createElement("p");

product.innerText = item.name + " - ₹" + item.price + " x " + (item.quantity || 1);
const addBtn = document.createElement("button");

addBtn.innerText = "+";

addBtn.addEventListener("click", function() {
    cart[index].quantity++;
    updateCart();
});

product.appendChild(addBtn);
const removeBtn = document.createElement("button");

removeBtn.innerText = "Remove";

removeBtn.addEventListener("click", function() {
    if (cart[index].quantity > 1) {
    cart[index].quantity--;
} else {
    cart.splice(index, 1);
}

updateCart();
});

product.appendChild(removeBtn);

cartItems.appendChild(product);
    });

    cartTotal.innerText = total;
    localStorage.setItem("tasteBiteCart", JSON.stringify(cart));
}
updateCart();
