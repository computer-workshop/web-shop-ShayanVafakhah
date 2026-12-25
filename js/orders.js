const orders = getOrders().slice().reverse();
const ordersList = document.getElementById("orders-list");
const ordersTable = document.querySelector(".orders-table-container");
const ordersEmpty = document.getElementById("orders-empty");

if (orders.length === 0) {
    ordersTable.hidden = true;
    ordersEmpty.hidden = false;
} else {
    ordersTable.hidden = false;
    ordersEmpty.hidden = true;

    orders.forEach(function(order) {
        const row = document.createElement("tr");

        const items = order.items.map(function(item) {
            return item.name + " (" +
                Number(item.qty).toLocaleString("fa-IR") + " عدد)";
        }).join("، ");

        const values = [
            "#" + order.id,
            order.date,
            items,
            formatPrice(order.total)
        ];

        values.forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        ordersList.appendChild(row);
    });
}