const orders = [
    {
        id: 1,
        customer: 'Alice',
        items: [
            { name: 'Hammer', price: 25, quantity: 2 },
            { name: 'Pliers', price: 12.5, quantity: 1 },
        ],
        status: 'paid',
    },
    {
        id: 2,
        customer: 'Bob',
        items: [
            { name: 'Drill', price: 80, quantity: 1 },
            { name: 'Screwdriver', price: 8, quantity: 3 },
        ],
        status: 'pending',
    },
    {
        id: 3,
        customer: 'Charlie',
        items: [],
        status: 'cancelled',
    },
];

function calculateOrderTotal(order) {
    if (!order.items || order.items.length === 0) {
        return 0;
    }

    let total = 0;

    for (const item of order.items) {
        total += item.price * item.quantity;
    }

    return total;
}

function getOrderMessage(status) {
    switch (status) {
        case 'paid':
            return 'Order is ready for processing';

        case 'pending':
            return 'Waiting for payment';

        case 'cancelled':
            return 'Order was cancelled';

        default:
            return 'Unknown order status';
    }
}

function getOrdersByStatus(orders, status) {
    return orders.filter(order => order.status === status);
}

function getOrdersWithTotal(orders) {
    return orders.map(order => ({
        ...order,
        total: calculateOrderTotal(order),
    }));
}

function calculateRevenue(orders) {
    return orders
        .filter(order => order.status === 'paid')
        .reduce((total, order) => {
            return total + calculateOrderTotal(order);
        }, 0);
}

function findOrderById(orders, id) {
    return orders.find(order => order.id === id);
}

module.exports = {
    orders,
    calculateOrderTotal,
    getOrderMessage,
    getOrdersByStatus,
    getOrdersWithTotal,
    calculateRevenue,
    findOrderById,
};