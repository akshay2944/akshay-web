import { useEffect, useState } from "react";
import API from "../../../api/api";

function AllProductCards() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const GetProducts = async () => {
      try {
        const response = await API.get("/api/products");
        setProducts(response.data.products || []);
      } catch (error) {
        console.error("Could not load products:", error.message);
        setMessage(
          error.response?.data?.message || "Could not load products."
        );
      } finally {
        setLoading(false);
      }
    };

    GetProducts();
  }, []);

  if (loading) {
    return <p className="py-10 text-center text-gray-600">Loading products...</p>;
  }

  if (message) {
    return <p className="py-10 text-center text-red-600">{message}</p>;
  }

  if (products.length === 0) {
    return <p className="py-10 text-center text-gray-600">No products found.</p>;
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <section className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-700">
              Store inventory
            </span>
            <h1 className="mt-3 text-3xl font-bold text-gray-900">
              All products
            </h1>
          </div>
          <p className="text-sm text-gray-500">
            {products.length} {products.length === 1 ? "product" : "products"}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <article
              key={product._id}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 grid h-32 place-items-center rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100">
                <span className="text-5xl" aria-hidden="true">📦</span>
              </div>

              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-bold text-gray-900">
                  {product.name}
                </h2>
                <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  In stock
                </span>
              </div>

              <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-sm text-gray-600">
                {product.description}
              </p>

              {product.barcode && (
                <p className="mt-3 text-xs text-gray-500">
                  Barcode: {product.barcode}
                </p>
              )}

              {product.store?.name && (
                <p className="mt-1 text-xs text-gray-500">
                  Store: {product.store.name}
                </p>
              )}

              <div className="mt-5 border-t border-gray-100 pt-4">
                <span className="text-2xl font-bold text-indigo-700">
                  ${Number(product.price).toFixed(2)}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export { AllProductCards };