document.addEventListener("DOMContentLoaded", function () {
    loadCustomers();
});

function loadCustomers() {

    fetch("https://localhost:7116/api/customer/customers") 
        .then(response => response.json())
        .then(data => {

            let tableBody = document.querySelector("#customersTable tbody");
            tableBody.innerHTML = "";

            data.forEach(customer => {

                let row = `
                    <tr>
                        <td>${customer.id}</td>
                        <td>${customer.name}</td>
                        <td>${customer.email}</td>
                    </tr>
                `;

                tableBody.innerHTML += row;
            });
        })
        .catch(error => {
            console.error("Error loading customers:", error);
            alert("Failed to load customers.");
        });
}


function goToDashboard() {
    window.location.href = "/Admin/Dashboard";
}