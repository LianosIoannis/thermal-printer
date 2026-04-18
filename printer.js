require('dotenv').config();
const { ThermalPrinter, PrinterTypes } = require('node-thermal-printer');

function getInterface() {
  const type = process.env.PRINTER_INTERFACE;

  if (type === 'usb') {
    return 'usb';
  }

  if (type === 'network') {
    return `tcp://${process.env.PRINTER_IP}:${process.env.PRINTER_PORT}`;
  }

  return type; // fallback (e.g. printer:Name)
}

function createPrinter() {
  return new ThermalPrinter({
    type: PrinterTypes[process.env.PRINTER_TYPE] || PrinterTypes.EPSON,
    interface: getInterface(),
    options: {
      timeout: 5000
    }
  });
}

module.exports = { createPrinter };