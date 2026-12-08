const fs = require('node:fs/promises');
const path = require('node:path');

async function exportOrderReport(orders, fileName = 'order-report.csv') {
    try {
        if (!Array.isArray(orders)) {
            throw new Error('Orders must be an array');
        }

        if (orders.length === 0) {
            throw new Error('No orders available for export');
        }

        const header = 'ID,Customer,Status,Total';

        const rows = orders.map(order => {
            if (
                !order.id ||
                !order.customer ||
                typeof order.total !== 'number'
            ) {
                throw new Error('Invalid order data');
            }

            return `${order.id},${order.customer},${order.status},${order.total}`;
        });

        const report = [header, ...rows].join('\n');

        const directory = path.join(__dirname, '../reports');
        await fs.mkdir(directory, { recursive: true });

        const filePath = path.join(directory, fileName);

        await fs.writeFile(filePath, report, 'utf-8');

        return {
            success: true,
            filePath,
            exportedOrders: rows.length,
        };
    } catch (error) {
        throw new Error(`Report export failed: ${error.message}`);
    }
}

module.exports = { exportOrderReport };