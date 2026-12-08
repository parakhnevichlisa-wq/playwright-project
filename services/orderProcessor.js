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