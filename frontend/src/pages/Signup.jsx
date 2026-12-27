// src/pages/Signup.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { registerUser, clearError } from "../features/authSlice";
import { club } from "../data/club";

// same rules as the backend
const signupSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(3, "Name must be at least 3 characters")
      .max(20, "Name must be 20 characters or fewer"),
    emailId: z.string().trim().email("Invalid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/,
        "Include uppercase, lowercase, number and symbol"
      ),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const input =
  "w-full rounded-lg border border-gray-300 bg-white pl-10 pr-10 py-3 text-gray-900 outline-none focus:border-club-red focus:ring-2 focus:ring-club-red/20 transition";

const Field = ({ id, label, icon: Icon, error, children, ...props }) => (
  <div>
    <label htmlFor={id} className="text-sm font-semibold">
      {label}
    </label>
    <div className="relative mt-1">
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      <input
        id={id}
        className={input}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {children}
    </div>
    {error && (
      <p id={`${id}-error`} className="mt-1 text-sm text-club-red">
        {error.message}
      </p>
    )}
  </div>
);

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(signupSchema), mode: "onBlur" });

  useEffect(() => () => { dispatch(clearError()); }, [dispatch]);

  // signing up also logs you in, and the app then opens the dashboard
  const onSubmit = ({ firstName, emailId, password }) =>
    dispatch(registerUser({ firstName, emailId, password }));

  const type = showPassword ? "text" : "password";
  const busy = loading || isSubmitting;

  return (
    <div className="bg-white grid lg:grid-cols-2 min-h-[36rem]">
      <div className="hidden lg:flex flex-col items-center justify-center gap-6 bg-gradient-to-br from-club-red to-[#6e130b] text-white text-center p-10">
        <img src={club.logo} alt="" className="w-48 h-48 rounded-full" />
        <p className="font-head font-bold uppercase text-4xl">{club.name}</p>
        <p className="text-white/90">{club.values.join(" · ")}</p>
      </div>

      <div className="flex items-center justify-center px-4 py-12">
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="w-full max-w-sm space-y-4 text-gray-900"
        >
          <div className="text-center">
            <img
              src={club.logo}
              alt={club.name}
              className="lg:hidden mx-auto mb-4 w-24 h-24 rounded-full"
            />
            <h1 className="font-head font-bold uppercase text-4xl text-club-red">
              Create account
            </h1>
          </div>

          <Field
            id="firstName"
            label="Name"
            icon={User}
            autoComplete="given-name"
            error={errors.firstName}
            {...register("firstName")}
          />
          <Field
            id="emailId"
            label="Email"
            icon={Mail}
            type="email"
            autoComplete="email"
            error={errors.emailId}
            {...register("emailId")}
          />
          <Field
            id="password"
            label="Password"
            icon={Lock}
            type={type}
            autoComplete="new-password"
            error={errors.password}
            {...register("password")}
          >
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </Field>
          <p className="text-xs text-gray-500">
            At least 8 characters with uppercase, lowercase, number and symbol.
          </p>
          <Field
            id="confirmPassword"
            label="Confirm password"
            icon={Lock}
            type={type}
            autoComplete="new-password"
            error={errors.confirmPassword}
            {...register("confirmPassword")}
          />

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 text-club-red text-sm p-3"
            >
              {String(error)}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-full bg-club-red text-white font-bold py-3 hover:opacity-90 disabled:opacity-60 transition"
          >
            {busy ? "Creating account..." : "Create account"}
          </button>

          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-club-red font-bold hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;