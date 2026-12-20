import { useState } from "react";
import API from "../../../api/api";
import { Navigate } from "react-router-dom";

function ProductRegisterCard() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    barcode: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      await API.post("/api/products", {
        ...formData,
        price: Number(formData.price),
      });

      setMessage("Product registered successfully.");
      setFormData({
        name: "",
        description: "",
        price: "",
        barcode: "",
      });
      Navigate("/AllProductCards")
    } catch (error) {
      console.error("Product registration error:", error.message);
      setMessage(
        error.response?.data?.message || "Could not register product."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-lg rounded-3xl border border-gray-200 bg-white p-6 shadow-xl sm:p-8"
      >
        <div className="mb-6">
          <span className="inline-flex rounded-full bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-700">
            Store dashboard
          </span>

          <h1 className="mt-3 text-2xl font-bold text-gray-900">
            Register a product
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Add product details to your store.
          </p>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-gray-700">
              Product name
            </span>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="e.g. Handmade mug"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium text-gray-700">
              Description
            </span>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              placeholder="Describe the product"
              className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium text-gray-700">
              Price
            </span>
            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={formData.price}
              onChange={handleChange}
              required
              placeholder="0.00"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium text-gray-700">
              Barcode
            </span>
            <input
              name="barcode"
              value={formData.barcode}
              onChange={handleChange}
              placeholder="Enter product barcode"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </label>
        </div>

        {message && (
          <p className="mt-4 rounded-xl bg-gray-100 px-4 py-3 text-sm text-gray-700">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-md transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Registering..." : "Add product"}
        </button>
      </form>
    </main>
  );
}

export { ProductRegisterCard };