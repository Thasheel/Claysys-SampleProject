document.addEventListener("DOMContentLoaded", function () {

    const userId = 1;
    const container = document.getElementById("ordersContainer");

    fetch("https://localhost:7116/api/Orders/user/" + userId)
        .then(response => response.json())
        .then(data => {

            if (!data || data.length === 0) {
                container.innerHTML = "<p>No orders found.</p>";
                return;
            }

            let html = "";

            data.forEach(order => {

                let statusClass = "status-processing";
                let statusText = order.status || "Processing";

                if (statusText.toLowerCase() === "delivered")
                    statusClass = "status-delivered";
                else if (statusText.toLowerCase() === "shipped")
                    statusClass = "status-shipped";

                html += `
                    <div class="order-card">

                        <div class="order-top">
                            <div>
                                <strong>Order Placed</strong>
                                ${new Date(order.createdAt).toLocaleDateString()}
                            </div>

                            <div>
                                <strong>Total</strong>
                                ₹${order.totalAmount}
                            </div>

                            <div>
                                <strong>Ship To</strong>
                                ${order.fullName}
                            </div>

                            <div>
                                <strong>Order #</strong>
                                ${order.id}
                            </div>
                        </div>

                        <div class="order-body">
                            <p><strong>Payment:</strong> ${order.paymentMethod}</p>
                            <p>
                                <strong>Status:</strong> 
                                <span class="status-badge ${statusClass}">
                                    ${statusText}
                                </span>
                            </p>
                        </div>

                    </div>
                `;
            });

            container.innerHTML = html;
        })
        .catch(error => {
            container.innerHTML = "<p style='color:red;'>Failed to load orders.</p>";
        });

});