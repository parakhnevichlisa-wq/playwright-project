const { exportOrderReport } = require('./orderReport');

const orders = [
    {
        id: 1,
        customer: 'Alice',
        status: 'paid',
        total: 62.5,
    },
    {
        id: 2,
        customer: 'Bob',
        status: 'pending',
        total: 104,
    },
];

async function run() {
    try {
        const result = await exportOrderReport(orders);

        console.log('Report created:', result.filePath);
        console.log('Exported orders:', result.exportedOrders);

        await exportOrderReport([]);
    } catch (error) {
        console.log(error.message);
    }
}

run();