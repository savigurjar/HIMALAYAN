// src/pages/ForgetPassword.jsx
import { useEffect } from "react";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, Mail } from "lucide-react";
import { forgotPassword, clearError } from "../features/authSlice";
import { club } from "../data/club";

const schema = z.object({
  emailId: z.string().trim().email("Invalid email address"),
});

const input =
  "w-full rounded-lg border border-gray-300 bg-white pl-10 pr-4 py-3 text-gray-900 outline-none focus:border-club-red focus:ring-2 focus:ring-club-red/20 transition";
const button =
  "w-full rounded-full bg-club-red text-white font-bold py-3 hover:opacity-90 disabled:opacity-60 transition";
const icon =
  "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none";

const ForgotPassword = () => {
  const dispatch = useDispatch();
  const { loading, error, forgotPasswordMessage } = useSelector(
    (state) => state.auth
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), mode: "onBlur" });

  // clear old messages on entering and leaving the page
  useEffect(() => {
    dispatch(clearError());
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const onSubmit = (data) => dispatch(forgotPassword(data));
  const busy = loading || isSubmitting;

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
              Forgot password
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Enter your registered email and we'll send you a reset link.
            </p>
          </div>

          {forgotPasswordMessage ? (
            <div className="space-y-4">
              <div
                role="status"
                className="flex gap-2 rounded-lg bg-green-50 text-green-800 text-sm p-3"
              >
                <CheckCircle className="w-5 h-5 shrink-0" />
                <p>
                  {forgotPasswordMessage} Check your spam folder too. The link
                  works for 10 minutes.
                </p>
              </div>
              <button
                type="button"
                onClick={() => dispatch(clearError())}
                className={button}
              >
                Send another link
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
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
                    aria-describedby={
                      errors.emailId ? "emailId-error" : undefined
                    }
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

              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 text-club-red text-sm p-3"
                >
                  {String(error)}
                </p>
              )}

              <button type="submit" disabled={busy} className={button}>
                {busy ? "Sending..." : "Send reset link"}
              </button>
            </form>
          )}

          <p className="text-center text-sm text-gray-600">
            <Link to="/login" className="text-club-red font-bold hover:underline">
              Back to login
            </Link>
          </p>
          {club.email && (
            <p className="text-center text-sm text-gray-600">
              Need help?{" "}
              <a
                href={`mailto:${club.email}`}
                className="text-club-red hover:underline break-all"
              >
                {club.email}
              </a>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;