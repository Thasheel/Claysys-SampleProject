document.addEventListener("DOMContentLoaded", () => {
    getContacts();
});

async function getContacts() {
    try {
        const response = await fetch("https://localhost:7116/api/contact", {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Failed to fetch contacts");
        }

        const data = await response.json();
        renderContacts(data);

    } catch (error) {
        console.error("Error:", error);
        alert("Unable to load contacts.");
    }
}

function renderContacts(contacts) {
    const tableBody = document.querySelector("#contactsTable tbody");
    tableBody.innerHTML = "";

    contacts.forEach(contact => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${contact.id}</td>
            <td>${contact.fullName}</td>
            <td>${contact.email}</td>
            <td>${contact.phoneNumber}</td>
            <td>${contact.message}</td>
        `;

        tableBody.appendChild(row);
    });
}