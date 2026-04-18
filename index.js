const { createPrinter } = require("./printer");

async function testPrint() {
	try {
		const printer = createPrinter();

		const isConnected = await printer.isPrinterConnected();
		console.log("Connected:", isConnected);

		if (!isConnected) {
			throw new Error("Printer not connected");
		}

		printer.alignCenter();
		printer.println("TEST RECEIPT");
		printer.drawLine();

		printer.alignLeft();
		printer.println("Item 1       €10.00");
		printer.println("Item 2       €5.00");

		printer.drawLine();
		printer.alignRight();
		printer.println("TOTAL: €15.00");

		printer.newLine();
		printer.alignCenter();
		printer.println("Thank you!");

		printer.cut();

		await printer.execute();

		console.log("Print successful");
	} catch (err) {
		console.error("Print failed:", err.message);
	}
}

testPrint();
