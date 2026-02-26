document.addEventListener("DOMContentLoaded", function () {
    loadOrders();
});

function loadOrders() {

    fetch("https://localhost:7116/api/Orders/all")
        .then(response => response.json())
        .then(data => {

            const tableBody = document.querySelector("#ordersTable tbody");
            tableBody.innerHTML = "";

            data.forEach(order => {

                let row = `
                    <tr>
                        <td>${order.id}</td>
                        <td>${order.fullName}</td>
                        <td>₹ ${order.totalAmount}</td>
                        <td>
                            <span id="status-${order.id}" 
                                  class="status-badge status-${order.status}">
                                ${order.status}
                            </span>
                        </td>
                        <td>
                            <select onchange="updateStatus(${order.id}, this.value)">
                                <option value="Pending" ${order.status === "Pending" ? "selected" : ""}>Pending</option>
                                <option value="Processing" ${order.status === "Processing" ? "selected" : ""}>Processing</option>
                                <option value="Shipped" ${order.status === "Shipped" ? "selected" : ""}>Shipped</option>
                                <option value="Delivered" ${order.status === "Delivered" ? "selected" : ""}>Delivered</option>
                                <option value="Cancelled" ${order.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                            </select>
                        </td>
                    </tr>
                `;

                tableBody.innerHTML += row;
            });
        })
        .catch(error => console.error("Error loading orders:", error));
}

function updateStatus(orderId, status) {

    fetch(`https://localhost:7116/api/Orders/update-status/${orderId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ status: status })
    })
        .then(response => {
            if (!response.ok) {
                throw new Error("Update failed");
            }
            return response.json();
        })
        .then(() => {

            let badge = document.getElementById("status-" + orderId);
            badge.innerText = status;
            badge.className = "status-badge status-" + status;
            badge.classList.add("updated");

            alert("Status updated successfully!");
        })
        .catch(error => {
            console.error("Error updating:", error);
            alert("Error updating status");
        });
}

function goToDashboard() {
    window.location.href = "/Admin/Dashboard";
}