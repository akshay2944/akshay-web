import { useState } from "react";
import { Registerapi } from "../../../api/instanc.jsx";
import { useNavigate } from "react-router-dom";

function Registration() {
  const [form, setForm] = useState({ name: "", email: "",address:"",phone:"", passward:""});
  const [loding ,setloding]=useState(false)

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
  setloding(true);
  event.preventDefault();

  const response = await Registerapi(form);
  console.log(response.data);

  console.log(form);
  setloding(false);
  navigate("/Login");
}

  if (loding) {
    return ( <div>Loading</div>)
    
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-10 grid max-w-sm gap-4 rounded-xl bg-white p-6 shadow-lg"
    >
      <h2 className="text-2xl font-bold text-gray-800">Register</h2>

      <div className="grid gap-1">
        <label htmlFor="name" className="text-sm font-medium text-gray-700">
          Name
        </label>
        <input
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </div><div className="grid gap-1">
        <label htmlFor="email" className="text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
          className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </div>

      <div className="grid gap-1">
        <label htmlFor="passward" className="text-sm font-medium text-gray-700">
          passward
        </label>
        <input
          id="passward"
          name="passward"
          type="passward"
          value={form.passward}
          onChange={handleChange}
          required
          className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </div>
      <div className="grid gap-1">
        <label htmlFor="address" className="text-sm font-medium text-gray-700">
          address
        </label>
        <input
          id="address"
          name="address"
          type="address"
          value={form.address}
          onChange={handleChange}
          required
          className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </div>
      <div className="grid gap-1">
        <label htmlFor="phone" className="text-sm font-medium text-gray-700">
          phone
        </label>
        <input
          id="phone"
          name="phone"
          type="phone"
          value={form.phone}
          onChange={handleChange}
          required
          className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </div>

      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
      >
        Create account
      </button>
    </form>
  );
}

export { Registration };