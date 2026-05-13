let cart = JSON.parse(localStorage.getItem("cart")) || [];

const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Produk berhasil ditambahkan!");
    });
});
function updateCartCount() {
    let count = document.getElementById("cart-count");
    if (count) {
        count.innerText = cart.length;
    }
}

updateCartCount();