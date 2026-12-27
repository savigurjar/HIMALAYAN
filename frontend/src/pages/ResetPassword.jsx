// src/pages/ResetPassword.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, Eye, EyeOff, Lock } from "lucide-react";
import axiosClient from "../utils/axiosClient";
import { club } from "../data/club";

const schema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/,
        "Include uppercase, lowercase, number and symbol"
      ),
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const input =
  "w-full rounded-lg border border-gray-300 bg-white pl-10 pr-10 py-3 text-gray-900 outline-none focus:border-club-red focus:ring-2 focus:ring-club-red/20 transition";
const icon =
  "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none";
const button =
  "w-full rounded-full bg-club-red text-white font-bold py-3 hover:opacity-90 disabled:opacity-60 transition";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [done, setDone] = useState("");
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), mode: "onBlur" });

  // redirect to login after success; clear the timer if unmounted early
  useEffect(() => {
    if (!done) return;
    const timer = setTimeout(() => navigate("/login"), 3000);
    return () => clearTimeout(timer);
  }, [done, navigate]);

  const onSubmit = async ({ password }) => {
    setError("");
    try {
      const res = await axiosClient.post(`/user/reset-password/${token}`, {
        password,
      });
      setDone(res.data.message || "Password reset successfully");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not reset the password. Please try again."
      );
    }
  };

  const field = (name, label) => (
    <div>
      <label htmlFor={name} className="text-sm font-semibold">
        {label}
      </label>
      <div className="relative mt-1">
        <Lock className={icon} />
        <input
          id={name}
          type={show ? "text" : "password"}
          autoComplete="new-password"
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          {...register(name)}
          className={input}
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "Hide password" : "Show password"}
          aria-pressed={show}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      {errors[name] && (
        <p id={`${name}-error`} className="mt-1 text-sm text-club-red">
          {errors[name].message}
        </p>
      )}
    </div>
  );

  return (
    <div className="bg-white grid lg:grid-cols-2 min-h-[36rem]">
      <div className="hidden lg:flex flex-col items-center justify-center gap-6 bg-gradient-to-br from-club-red to-[#6e130b] text-white text-center p-10">
        <img src={club.logo} alt="" className="w-48 h-48 object-contain" />
        <p className="font-head font-bold uppercase text-4xl">{club.name}</p>
        <p className="text-white/90">{club.values.join(" · ")}</p>
      </div>

      <div className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm space-y-5 text-gray-900">
          <div className="text-center">
            <img
              src={club.logo}
              alt={club.name}
              className="lg:hidden mx-auto mb-4 w-24 h-24 object-contain"
            />
            <h1 className="font-head font-bold uppercase text-4xl text-club-red">
              Reset password
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Choose a strong password you haven't used before.
            </p>
          </div>

          {done ? (
            <div
              role="status"
              className="flex gap-2 rounded-lg bg-green-50 text-green-800 text-sm p-3"
            >
              <CheckCircle className="w-5 h-5 shrink-0" />
              <p>{done}. Taking you to login…</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              {field("password", "New password")}
              <p className="text-xs text-gray-500">
                At least 8 characters with uppercase, lowercase, number and symbol.
              </p>
              {field("confirmPassword", "Confirm password")}
              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 text-club-red text-sm p-3"
                >
                  {error}
                </p>
              )}
              <button type="submit" disabled={isSubmitting} className={button}>
                {isSubmitting ? "Saving..." : "Reset password"}
              </button>
            </form>
          )}

          <p className="text-center text-sm text-gray-600">
            <Link to="/login" className="text-club-red font-bold hover:underline">
              Back to login
            </Link>
            {" · "}
            <Link to="/forgot-password" className="text-club-red hover:underline">
              Get a new link
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;