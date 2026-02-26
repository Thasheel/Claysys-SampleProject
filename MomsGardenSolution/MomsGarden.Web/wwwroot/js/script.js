


const texts = [
    "🌿 Fresh Plants",
    "🌱 Locally Grown",
    "♻️ Eco-Friendly",
    "🚚 Home Delivery"
];

let index = 0;

const textBox = document.createElement("div");
textBox.innerText = texts[index];

textBox.style.cssText =
    "position:absolute;top:150px;left:50%;transform:translateX(-50%);" +
    "font-size:22px;font-weight:600;color:black;" +
    "z-index:999;transition:opacity .4s ease;";

document.body.appendChild(textBox);

setInterval(() => {
    textBox.style.opacity = "0";
    setTimeout(() => {
        index = (index + 1) % texts.length;
        textBox.innerText = texts[index];
        textBox.style.opacity = "1";
    }, 400);
}, 2000);


//ajax

$(function () {

    $.ajax({
        url: "https://localhost:7116/api/plants",
        method: "GET",
        success: function (data) {
            loadPlants(data);
        },
        error: function (err) {
            console.log("API Error:", err);
        }
    });

});




function loadPlants(plants) {

    const container = document.getElementById("plantContainer");
    container.innerHTML = "";

    plants.forEach(p => {

        let stockText = p.stock > 0 ? "In Stock" : "Out of Stock";
        let stockClass = p.stock > 0 ? "in-stock" : "out-of-stock";
        let disabled = p.stock > 0 ? "" : "disabled";

        container.innerHTML += `
    <div class="plantitem">
        <img src="${p.imageUrl}" />
        <p class="plant-name">${p.name}</p>
        <p class="price">₹${p.price}</p>
        <p class="stock-status ${stockClass}">${stockText}</p>
            <button class="add-btn" data-id="${p.plantId}" ${disabled}  >
    Add to Cart
</button    
    </div>
`;
    });

  
}

//jquery

$(function () {

    const $popup = $("<div>")
        .text("🌿 Use PLANT25 & Get 25% OFF on all plants 🌸")
        .css({
            position: "fixed",
            top: "-100px",   
            left: "50%",
            transform: "translateX(-50%)",
            background: "linear-gradient(90deg, #2e7d32, #66bb6a)",
            color: "#fff",
            padding: "20px 40px",
            fontSize: "18px",
            borderRadius: "8px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
            zIndex: "9999",
            fontWeight: "600"
        });

    $("body").append($popup);

    $popup.animate({ top: "70px" }, 600)
        .delay(2500)
        .animate({ top: "-100px" }, 600); 
}); 



$(document).off("click", ".add-btn").on("click", ".add-btn", async function () {

    if (!isLoggedIn) {
        alert("Please login first!");
        return;
    }

    const plantId = parseInt($(this).attr("data-id"));
    const userId = 1;

    if (!plantId) {
        console.error("Invalid plant ID");
        return;
    }

    try {
        const response = await fetch("https://localhost:7116/api/cart", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                userId: userId,
                plantId: plantId,
                quantity: 1
            })
        });

        if (!response.ok) {
            console.error("Server error");
            return;
        }

        const $message = $("<div>")
            .text("🌿 Added To Cart Successfully!")
            .css({
                position: "fixed",
                top: "20px",
                left: "50%",
                transform: "translateX(-50%)",
                background: "green",
                color: "#fff",
                padding: "15px 30px",
                borderRadius: "8px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
                zIndex: "9999",
                display: "none",
                fontSize: "16px"
            });

        $("body").append($message);
        $message.fadeIn(400).delay(1500).fadeOut(400);

    } catch (error) {
        console.error("API Error:", error);
    }
});



async function loadCartCount() {
    const cartCountElement = document.getElementById("cart-count");
    console.log(isLoggedIn)

    if (!isLoggedIn) {
        cartCountElement.innerText = 0;
        return;
    }

    try {
        const response = await fetch("https://localhost:7116/api/cart", {
            credentials: "include"
        });

        if (!response.ok) {
            cartCountElement.innerText = 0;
            return;
        }

        const items = await response.json();

        let totalItems = 0;
        items.forEach(item => {
            totalItems += item.quantity;
        });

        cartCountElement.innerText = totalItems;

    } catch (error) {
        console.error("Error loading cart:", error);
        cartCountElement.innerText = 0;
    }
}

document.addEventListener("DOMContentLoaded", function () {
    loadCartCount();
});


document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");

    form.addEventListener("submit", function (event) {

     
        if (!isLoggedIn) {
            event.preventDefault();
            createPopup("Please login first to send a message.", "#dc3545");
            return;
        }

       
        createPopup("Thank you! We will contact you soon.", "#28a745");

       
    });

});


function createPopup(message, buttonColor) {

    
    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.backgroundColor = "rgba(0,0,0,0.6)";
    overlay.style.display = "flex";
    overlay.style.justifyContent = "center";
    overlay.style.alignItems = "center";
    overlay.style.zIndex = "9999";

   
    const popup = document.createElement("div");
    popup.style.backgroundColor = "#fff";
    popup.style.padding = "30px";
    popup.style.borderRadius = "12px";
    popup.style.width = "340px";
    popup.style.textAlign = "center";
    popup.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
    popup.style.animation = "fadeIn 0.3s ease";

   
    const text = document.createElement("p");
    text.innerText = message;
    text.style.fontSize = "16px";
    text.style.marginBottom = "20px";


    const button = document.createElement("button");
    button.innerText = "Close";
    button.style.padding = "8px 18px";
    button.style.border = "none";
    button.style.borderRadius = "6px";
    button.style.cursor = "pointer";
    button.style.backgroundColor = buttonColor;
    button.style.color = "#fff";

    button.onmouseover = () => button.style.opacity = "0.85";
    button.onmouseout = () => button.style.opacity = "1";

   
    button.addEventListener("click", function () {
        document.body.removeChild(overlay);
    });

  
    popup.appendChild(text);
    popup.appendChild(button);
    overlay.appendChild(popup);
    document.body.appendChild(overlay);
}