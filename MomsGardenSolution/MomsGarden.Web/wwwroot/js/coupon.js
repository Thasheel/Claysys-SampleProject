const baseUrl = "https://localhost:7116/api/Coupon";

document.addEventListener("DOMContentLoaded", () => {
    loadCoupons();
});



async function loadCoupons() {
    try {
        const response = await fetch(`${baseUrl}`);

        if (!response.ok) {
            throw new Error("Failed to fetch coupons");
        }

        const coupons = await response.json();

        const tbody = document.getElementById("couponTableBody");
        tbody.innerHTML = "";

        coupons.forEach(c => {
            const row = `
                <tr>
                    <td>${c.id}</td>
                    <td>${c.code}</td>
                    <td>${c.discountPercentage}%</td>
                    <td>${formatDate(c.expiryDate)}</td>
                    <td>${c.isActive ? "Active" : "Inactive"}</td>
                    <td>
                        <button class="action-btn edit-btn"
                            onclick="editCoupon(${c.id}, '${c.code}', ${c.discountPercentage}, '${c.expiryDate}', ${c.isActive})">
                            Edit
                        </button>

                        <button class="action-btn delete-btn"
                            onclick="deleteCoupon(${c.id})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });

    } catch (error) {
        console.error("Error:", error);
        alert("Error loading coupons");
    }
}


async function saveCoupon() {

    const id = document.getElementById("couponId").value;

    const couponData = {
        code: document.getElementById("code").value,
        discountPercentage: parseFloat(document.getElementById("discount").value),
        expiryDate: document.getElementById("expiry").value,
        isActive: document.getElementById("active").checked
    };

    try {

        let response;

        if (id) {
          
            response = await fetch(`${baseUrl}/update-coupon/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(couponData)
            });
        } else {
           
            response = await fetch(`${baseUrl}/create`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(couponData)
            });
        }

        if (!response.ok) {
            throw new Error("Failed to save coupon");
        }

        alert("Coupon saved successfully");

        clearForm();
        loadCoupons();

    } catch (error) {
        console.error(error);
        alert("Error saving coupon");
    }
}


async function deleteCoupon(id) {

    if (!confirm("Are you sure you want to delete this coupon?"))
        return;

    try {

        const response = await fetch(`${baseUrl}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        alert("Coupon deleted successfully");

        loadCoupons();

    } catch (error) {
        console.error(error);
        alert("Error deleting coupon");
    }
}

function editCoupon(id, code, discount, expiry, active) {

    document.getElementById("couponId").value = id;
    document.getElementById("code").value = code;
    document.getElementById("discount").value = discount;
    document.getElementById("expiry").value = expiry.split("T")[0];
    document.getElementById("active").checked = active;
}



function clearForm() {
    document.getElementById("couponId").value = "";
    document.getElementById("code").value = "";
    document.getElementById("discount").value = "";
    document.getElementById("expiry").value = "";
    document.getElementById("active").checked = false;
}



function formatDate(dateString) {
    return dateString.split("T")[0];
}