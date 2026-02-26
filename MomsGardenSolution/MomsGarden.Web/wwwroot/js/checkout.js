const userId = 1;

async function confirmOrder() {

    const fullName = document.getElementById("fullName").value;
    const phone = document.getElementById("phone").value;
    const pincode = document.getElementById("pincode").value;
    const city = document.getElementById("city").value;
    const state = document.getElementById("state").value;
    const streetAddress = document.getElementById("streetAddress").value;
    const paymentMethod = document.getElementById("paymentMethod").value;

    if (!fullName || !phone || !pincode || !city || !state || !streetAddress) {
        alert("Please fill all fields");
        return;
    }

    const orderData = {
        userId: userId,
        fullName: fullName,
        phone: phone,
        pincode: pincode,
        city: city,
        state: state,
        streetAddress: streetAddress,
        paymentMethod: paymentMethod
    };

    try {
        const response = await fetch("https://localhost:7116/api/orders/purchase", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(orderData)
        });

        if (!response.ok) {
            alert("Order Failed");
            return;
        }

        const result = await response.json();

    
        const style = document.createElement("style");
        style.innerHTML = `
.success-message {
    max-width: 400px;
    margin: 20px auto;
    padding: 14px 18px;
    border-radius: 8px;
    background: linear-gradient(135deg, #28a745, #218838);
    color: #ffffff;
    font-size: 16px;
    font-weight: 500;
    text-align: center;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    letter-spacing: 0.3px;
    animation: fadeIn 0.4s ease-in-out;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
`;
        document.head.appendChild(style);

       
        const messageElement = document.getElementById("successMessage");
        messageElement.innerHTML = "✔ Order Placed Successfully!";
        messageElement.classList.add("success-message");

        setTimeout(() => {
            window.location.href = "/Home/Index";
        }, 2000);

    } catch (error) {
        console.error(error);
        alert("Something went wrong");
    }
}

