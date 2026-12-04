
import { useState } from "react";
import BarcodeScanner from "./BarcodeScanner";

function Billing() {
  const [barcode, setBarcode] = useState("");

  const products = [
    {
      id: 1,
      name: "Rice 5KG",
      barcode: "8901234567890",
      price: 350,
    },
    {
      id: 2,
      name: "Milk 1L",
      barcode: "8901234567891",
      price: 60,
    },
  ];

  const handleScan = (code) => {
    setBarcode(code);

    const product = products.find(
      (item) => item.barcode === code
    );

    if (product) {
      alert(
        `Product: ${product.name}\nPrice: ₹${product.price}`
      );
    } else {
      alert("Product not found!");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-6">
        Supermarket POS Billing
      </h1>

      <BarcodeScanner onScan={handleScan} />

      <div className="mt-6 bg-white p-5 rounded-xl shadow">

        <label className="block font-semibold mb-2">
          Scanned Barcode
        </label>

        <input
          value={barcode}
          readOnly
          placeholder="Scan product barcode"
          className="w-full border rounded-lg p-3"
        />

      </div>

    </div>
  );
}

export default Billing;
