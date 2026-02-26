const userId = 1;

let cartItemCount = 0;
let originalTotal = 0;
let couponApplied = false;

document.addEventListener("DOMContentLoaded", function () {
    loadCart();
});

async function loadCart() {
    try {
        const response = await fetch("https://localhost:7116/api/cart");

        if (!response.ok) throw new Error("Failed to load cart");

        const items = await response.json();

        const container = document.getElementById("cartItems");
        container.innerHTML = "";

        let totalPrice = 0;
        let totalItems = 0;

        if (!items || items.length === 0) {
            container.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`;
        } else {
            items.forEach(item => {

                totalItems += item.quantity;
                totalPrice += item.itemTotal;

                container.innerHTML += `
                    <div class="cart-item">
                        <div class="cart-left">
                            <img src="${item.image}" alt="${item.plantName}" />
                            <div class="cart-details">
                                <h3>${item.plantName}</h3>
                                <p class="stock">In stock</p>
                                <div class="cart-actions">
                                    <label>Qty:</label>
                                    <span>${item.quantity}</span>
                                    <button class="delete-btn"
                                        onclick="removeItem(${item.id})">
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div class="cart-price">
                            ₹ ${item.itemTotal.toFixed(2)}
                        </div>
                    </div>
                `;
            });
        }

        originalTotal = totalPrice; 
        couponApplied = false;

        document.getElementById("totalItems").innerText = totalItems;
        document.getElementById("totalPrice").innerText = totalPrice.toFixed(2);

        cartItemCount = totalItems;
        toggleCheckoutButton();

    } catch (error) {
        console.error("Error loading cart:", error);
    }
}

async function applyCoupon() {

    if (couponApplied) {
        document.getElementById("discountMessage").innerText =
            "Coupon already applied.";
        return;
    }

    const code = document.getElementById("couponCode").value.trim();

    if (!code) {
        document.getElementById("discountMessage").innerText =
            "Please enter coupon code.";
        return;
    }

    try {
        const response = await fetch("https://localhost:7116/api/coupon/validate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(code)
        });

        if (!response.ok) {
            document.getElementById("discountMessage").innerText =
                "Invalid or Expired Coupon.";
            return;
        }

        const data = await response.json();
        const discountPercent = data.discount;

        const discountAmount = originalTotal * discountPercent / 100;
        const finalTotal = originalTotal - discountAmount;

        document.getElementById("totalPrice").innerText =
            finalTotal.toFixed(2);

        document.getElementById("discountMessage").innerText =
            `${discountPercent}% discount applied successfully!`;

        couponApplied = true;

    } catch (error) {
        console.error(error);
        document.getElementById("discountMessage").innerText =
            "Something went wrong.";
    }
}

function toggleCheckoutButton() {
    const checkoutBtn = document.getElementById("cartbtn");

    if (!checkoutBtn) return;

    if (cartItemCount === 0) {
        checkoutBtn.disabled = true;
        checkoutBtn.style.opacity = "0.6";
        checkoutBtn.style.cursor = "not-allowed";
    } else {
        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = "1";
        checkoutBtn.style.cursor = "pointer";
    }
}

async function removeItem(id) {
    await fetch(`https://localhost:7116/api/cart/${id}`, { method: "DELETE" });
    loadCart();
}

function goToCheckout() {
    window.location.href = "/Home/Checkout";
}