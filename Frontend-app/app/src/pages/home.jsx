import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="min-h-[calc(100vh-5rem)] bg-gray-50 px-4 py-12">
      <section className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-700 p-8 text-white shadow-xl sm:p-12">
        <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-sm font-medium ring-1 ring-white/20">
          Store dashboard
        </span>

        <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Welcome to My Store
        </h1>

        <p className="mt-4 max-w-2xl text-indigo-100">
          Manage your inventory and browse the products in your store.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/AllProductCards"
            className="rounded-xl bg-white px-5 py-3 text-center font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            Browse products
          </Link>

          <Link
            to="/ProductRegisterCard"
            className="rounded-xl border border-white/40 px-5 py-3 text-center font-semibold text-white transition hover:bg-white/10"
          >
            Add a product
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;