// src/pages/Login.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { loginUser, clearError } from "../features/authSlice";
import { club } from "../data/club";

const loginSchema = z.object({
  emailId: z.string().trim().email("Invalid email address"),
  password: z.string().min(1, "Enter your password"),
});

const input =
  "w-full rounded-lg border border-gray-300 bg-white pl-10 pr-10 py-3 text-gray-900 outline-none focus:border-club-red focus:ring-2 focus:ring-club-red/20 transition";
const icon =
  "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(loginSchema), mode: "onBlur" });

  useEffect(() => () => { dispatch(clearError()); }, [dispatch]);

  const onSubmit = (data) => dispatch(loginUser(data));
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
          className="w-full max-w-sm space-y-5 text-gray-900"
        >
          <div className="text-center">
            <img
              src={club.logo}
              alt={club.name}
              className="lg:hidden mx-auto mb-4 w-24 h-24 rounded-full"
            />
            <h1 className="font-head font-bold uppercase text-4xl text-club-red">
              Login
            </h1>
          </div>

          <div>
            <label htmlFor="emailId" className="text-sm font-semibold">
              Email
            </label>
            <div className="relative mt-1">
              <Mail className={icon} />
              <input
                id="emailId"
                type="email"
                autoComplete="email"
                aria-invalid={!!errors.emailId}
                aria-describedby={errors.emailId ? "emailId-error" : undefined}
                {...register("emailId")}
                className={input}
              />
            </div>
            {errors.emailId && (
              <p id="emailId-error" className="mt-1 text-sm text-club-red">
                {errors.emailId.message}
              </p>
            )}
          </div>

          <div>
            <div className="flex justify-between text-sm">
              <label htmlFor="password" className="font-semibold">
                Password
              </label>
              <Link to="/forgot-password" className="text-club-red hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative mt-1">
              <Lock className={icon} />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? "password-error" : undefined}
                {...register("password")}
                className={input}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && (
              <p id="password-error" className="mt-1 text-sm text-club-red">
                {errors.password.message}
              </p>
            )}
          </div>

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
            {busy ? "Logging in..." : "Login"}
          </button>

          <p className="text-center text-sm text-gray-600">
            New here?{" "}
            <Link to="/signup" className="text-club-red font-bold hover:underline">
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;