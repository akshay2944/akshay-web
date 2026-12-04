
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Registerapi } from "../../api/api.jsx";

// Zod validation schema
const registerSchema = z
  .object({
    name: z
      .string()
      .min(3, "Name must be at least 3 characters"),

    email: z
      .string()
      .min(1, "Email is required")
      .email("Please enter a valid email"),

    phone: z
      .string()
      .min(10, "Phone number must be 10 digits")
      .max(10, "Phone number must be 10 digits")
      .regex(/^[0-9]+$/, "Only numbers are allowed"),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "At least one uppercase letter required")
      .regex(/[0-9]/, "At least one number required"),

    confirmPassword: z
      .string()
      .min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data) => {
    console.log("Registration Data:", data);

    // Remove confirm password before sending to backend
    const { confirmPassword, ...userData } = data;

    console.log("User Data:", userData);

    alert("Registration Successful!");
    reset();
  };

  const inputClass = (error) =>
    `w-full px-4 py-3 border rounded-lg outline-none transition
    focus:ring-2 focus:ring-blue-500 focus:border-blue-500
    ${error ? "border-red-500" : "border-gray-300"}`;

  const ErrorMessage = ({ message }) =>
    message ? (
      <p className="text-red-500 text-sm mt-1">{message}</p>
    ) : null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">

        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Create Account
          </h2>
          <p className="text-gray-500 mt-2">
            Register to get started
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              className={inputClass(errors.name)}
              {...register("name")}
            />
            <ErrorMessage message={errors.name?.message} />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className={inputClass(errors.email)}
              {...register("email")}
            />
            <ErrorMessage message={errors.email?.message} />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="Enter 10 digit phone number"
              className={inputClass(errors.phone)}
              {...register("phone")}
            />
            <ErrorMessage message={errors.phone?.message} />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              className={inputClass(errors.password)}
              {...register("password")}
            />
            <ErrorMessage message={errors.password?.message} />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Confirm password"
              className={inputClass(errors.confirmPassword)}
              {...register("confirmPassword")}
            />
            <ErrorMessage message={errors.confirmPassword?.message} />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700
            disabled:bg-blue-400 text-white font-semibold
            py-3 rounded-lg transition duration-200 shadow-md"
          >
            {isSubmitting ? "Registering..." : "Create Account"}
          </button>

        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 font-semibold hover:underline">
            Login
          </a>
        </p>

      </div>
    </div>
  );
}

export default RegisterForm;
