// profile.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Upload,
  AlertCircle,
  CheckCircle,
  Loader,
  Camera,
  Home,
  Globe,
  Map,
  Users,
  ChevronRight,
  Lock
} from "lucide-react";
import axiosClient from "../utils/axiosClient";
import { setUser } from "../features/authSlice";

/* ---------------- Zod Schema ---------------- */
const profileSchema = z.object({
  firstName: z.string()
    .min(3, "First name must be at least 3 characters")
    .max(20, "First name must be less than 20 characters"),
  lastName: z.string()
    .min(3, "Last name must be at least 3 characters")
    .max(20, "Last name must be less than 20 characters")
    .optional()
    .or(z.literal("")),
  phoneNumber: z.string()
    .regex(/^[0-9+\-\s()]{10,15}$/, "Invalid phone number")
    .optional()
    .or(z.literal("")),
  gender: z.enum(["male", "female", "other"]).optional().or(z.literal("")),
  dateOfBirth: z.string().optional().or(z.literal("")),
  address: z.object({
    street: z.string().optional().or(z.literal("")),
    city: z.string().optional().or(z.literal("")),
    state: z.string().optional().or(z.literal("")),
    country: z.string().optional().or(z.literal(""))
  }).optional()
});

/* ---------------- Animation variants ---------------- */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } }
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } }
};

/* ---------------- Reusable input classes ---------------- */
const inputBase =
  "w-full pl-12 pr-4 py-3 rounded-xl bg-white/80 border border-gray-300 text-[#71140B] placeholder-gray-400 " +
  "focus:outline-none focus:border-[#B92013] focus:ring-2 focus:ring-[#B92013]/25 " +
  "hover:border-[#B92013]/60 transition-all shadow-sm";

const labelBase = "block text-sm font-semibold text-gray-700 mb-2";
const iconBase = "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 transition-colors";

const Profile = () => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [profileImage, setProfileImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [userEmail, setUserEmail] = useState("");

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty }
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phoneNumber: "",
      gender: "",
      dateOfBirth: "",
      address: { street: "", city: "", state: "", country: "" }
    }
  });

  /* ---------------- Fetch profile ---------------- */
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const res = await axiosClient.get("/user/getProfile", { withCredentials: true });
        const user = res.data.user || res.data;

        let formattedDate = "";
        if (user.dateOfBirth) {
          formattedDate = new Date(user.dateOfBirth).toISOString().split("T")[0];
        }

        reset({
          firstName: user.firstName || "",
          lastName: user.lastName || "",
          phoneNumber: user.phoneNumber || "",
          gender: user.gender || "",
          dateOfBirth: formattedDate,
          address: {
            street: user.address?.street || "",
            city: user.address?.city || "",
            state: user.address?.state || "",
            country: user.address?.country || ""
          }
        });

        setUserEmail(user.emailId || "");
        if (user.profileImage) setImagePreview(user.profileImage);

        dispatch(
          setUser({
            firstName: user.firstName,
            lastName: user.lastName,
            emailId: user.emailId,
            role: user.role,
            profileImage: user.profileImage
          })
        );
      } catch (err) {
        console.error("Failed to load profile:", err);
        setError(err.response?.data?.message || "Failed to load profile data");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [reset, dispatch]);

  /* ---------------- Image selection ---------------- */
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 256 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
      setProfileImage(dataUrl);
      setImagePreview(dataUrl);
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      setMessage({ type: "error", text: "That file is not a readable image" });
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  /* ---------------- Submit ---------------- */
  const onSubmit = async (data) => {
    setSubmitting(true);
    setMessage({ type: "", text: "" });

    try {
      const res = await axiosClient.put("/user/updateProfile", {
        ...data,
        ...(profileImage && { profileImage })
      });

      if (res.data.user) {
        dispatch(
          setUser({
            firstName: res.data.user.firstName,
            lastName: res.data.user.lastName,
            emailId: res.data.user.emailId,
            role: res.data.user.role,
            profileImage: res.data.user.profileImage
          })
        );
      }

      setMessage({
        type: "success",
        text: res.data.message || "Profile updated successfully!"
      });
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Failed to update profile"
      });
    } finally {
      setSubmitting(false);
    }
  };

  /* ---------------- Loading screen ---------------- */
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="relative w-24 h-24">
            <div className="absolute inset-0 rounded-full border-4 border-[#B92013]/15" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-4 border-[#B92013] border-t-transparent"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <User className="w-8 h-8 text-[#B92013]" />
            </div>
          </div>
          <motion.p
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
            className="mt-6 text-lg font-medium text-[#B92013]"
          >
            Loading profile...
          </motion.p>
        </div>
      </div>
    );
  }

  /* ---------------- Error screen ---------------- */
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-red-50 border border-red-200 rounded-2xl p-8 max-w-md w-full text-center shadow-xl"
        >
          <div className="mx-auto w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mb-4">
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-red-700 mb-2">Error</h2>
          <p className="text-red-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shadow-md hover:shadow-lg"
          >
            Try Again
          </button>
        </motion.div>
      </div>
    );
  }

  /* ---------------- Main ---------------- */
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white">
      {/* ===== Header ===== */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#B92013]/10 via-[#8f180f]/5 to-[#20A24A]/10" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#B9201310_1px,transparent_1px),linear-gradient(to_bottom,#B9201310_1px,transparent_1px)] bg-[size:56px_56px]" />
          <motion.div
            animate={{ x: [0, 40, 0], y: [0, -20, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#B92013]/10 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -30, 0], y: [0, 25, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#20A24A]/10 blur-3xl"
          />
        </div>

        
      </div>

      {/* ===== Main card ===== */}
      <div className="max-w-4xl mx-auto px-4 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="bg-white rounded-3xl border border-gray-200 shadow-xl shadow-[#B92013]/5 overflow-hidden"
        >
          {/* Card header */}
          <div className="relative bg-gradient-to-r from-[#B92013]/10 via-[#8f180f]/5 to-[#20A24A]/10 p-6 border-b border-gray-200 overflow-hidden">
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-1/3"
            />
            <div className="relative flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#B92013] to-[#8f180f] flex items-center justify-center shadow-md">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#71140B]">Personal Information</h2>
                <p className="text-gray-600">Update your profile details and photo</p>
              </div>
            </div>
          </div>

          {/* Form body */}
          <div className="p-6 md:p-8">
            {/* ===== Avatar ===== */}
            <div className="flex flex-col items-center mb-8">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                className="relative group"
              >
                <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-[#B92013]/30 via-[#20A24A]/30 to-[#B92013]/30 opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-300" />
                <div className="relative w-28 h-28 rounded-full overflow-hidden bg-gray-100 border-4 border-white shadow-xl">
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#B92013]/10 to-[#8f180f]/10">
                      <User className="w-12 h-12 text-[#B92013]/40" />
                    </div>
                  )}
                </div>
                <label className="absolute bottom-0 right-0 w-10 h-10 bg-gradient-to-r from-[#B92013] to-[#8f180f] rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:shadow-2xl hover:scale-110 active:scale-95 transition-transform border-4 border-white">
                  <Camera className="w-5 h-5 text-white" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              </motion.div>
              <p className="mt-3 text-sm text-gray-500">
                Click the camera icon to change photo
              </p>
            </div>

            {/* ===== Read-only email ===== */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mb-6 p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-200 flex items-center gap-3"
            >
              <div className="p-2 rounded-lg bg-[#B92013]/10">
                <Mail className="w-5 h-5 text-[#B92013]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium">
                  Email (cannot be changed)
                </p>
                <p className="text-base text-[#71140B] font-semibold truncate">
                  {userEmail}
                </p>
              </div>
              <Lock className="w-5 h-5 text-gray-400 shrink-0" />
            </motion.div>

            {/* ===== Form ===== */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <motion.div
                variants={stagger}
                initial="hidden"
                animate="show"
                className="space-y-6"
              >
                {/* Name row */}
                <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelBase}>
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <Controller
                      name="firstName"
                      control={control}
                      render={({ field }) => (
                        <div className="relative group">
                          <User className={`${iconBase} group-focus-within:text-[#B92013]`} />
                          <input {...field} className={inputBase} placeholder="John" />
                        </div>
                      )}
                    />
                    {errors.firstName && (
                      <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.firstName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className={labelBase}>Last Name</label>
                    <Controller
                      name="lastName"
                      control={control}
                      render={({ field }) => (
                        <div className="relative group">
                          <User className={`${iconBase} group-focus-within:text-[#B92013]`} />
                          <input {...field} className={inputBase} placeholder="Doe" />
                        </div>
                      )}
                    />
                    {errors.lastName && (
                      <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.lastName.message}
                      </p>
                    )}
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.div variants={fadeUp}>
                  <label className={labelBase}>Phone Number</label>
                  <Controller
                    name="phoneNumber"
                    control={control}
                    render={({ field }) => (
                      <div className="relative group">
                        <Phone className={`${iconBase} group-focus-within:text-[#B92013]`} />
                        <input {...field} className={inputBase} placeholder="+1 234 567 890" />
                      </div>
                    )}
                  />
                  {errors.phoneNumber && (
                    <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.phoneNumber.message}
                    </p>
                  )}
                </motion.div>

                {/* Gender + DOB */}
                <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelBase}>Gender</label>
                    <Controller
                      name="gender"
                      control={control}
                      render={({ field }) => (
                        <div className="relative group">
                          <Users className={`${iconBase} z-10 group-focus-within:text-[#B92013]`} />
                          <select
                            {...field}
                            className={`${inputBase} appearance-none cursor-pointer`}
                          >
                            <option value="">Select</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                          </select>
                          <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 rotate-90 pointer-events-none" />
                        </div>
                      )}
                    />
                  </div>

                  <div>
                    <label className={labelBase}>Date of Birth</label>
                    <Controller
                      name="dateOfBirth"
                      control={control}
                      render={({ field }) => (
                        <div className="relative group">
                          <Calendar className={`${iconBase} group-focus-within:text-[#B92013]`} />
                          <input
                            {...field}
                            type="date"
                            className={inputBase}
                          />
                        </div>
                      )}
                    />
                  </div>
                </motion.div>

                {/* Address */}
                <motion.div variants={fadeUp} className="space-y-4">
                  <h3 className="text-lg font-bold text-[#71140B] flex items-center gap-2 border-b border-gray-200 pb-2">
                    <MapPin className="w-5 h-5 text-[#8f180f]" />
                    Address
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Controller
                      name="address.street"
                      control={control}
                      render={({ field }) => (
                        <div className="relative group">
                          <Home className={`${iconBase} group-focus-within:text-[#B92013]`} />
                          <input {...field} placeholder="Street" className={inputBase} />
                        </div>
                      )}
                    />
                    <Controller
                      name="address.city"
                      control={control}
                      render={({ field }) => (
                        <div className="relative group">
                          <MapPin className={`${iconBase} group-focus-within:text-[#B92013]`} />
                          <input {...field} placeholder="City" className={inputBase} />
                        </div>
                      )}
                    />
                    <Controller
                      name="address.state"
                      control={control}
                      render={({ field }) => (
                        <div className="relative group">
                          <Map className={`${iconBase} group-focus-within:text-[#B92013]`} />
                          <input {...field} placeholder="State" className={inputBase} />
                        </div>
                      )}
                    />
                    <Controller
                      name="address.country"
                      control={control}
                      render={({ field }) => (
                        <div className="relative group">
                          <Globe className={`${iconBase} group-focus-within:text-[#B92013]`} />
                          <input {...field} placeholder="Country" className={inputBase} />
                        </div>
                      )}
                    />
                  </div>
                </motion.div>
              </motion.div>

              {/* Message */}
              {message.text && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`p-4 rounded-xl flex items-center gap-3 ${
                    message.type === "success"
                      ? "bg-green-50 text-green-800 border border-green-200"
                      : "bg-red-50 text-red-800 border border-red-200"
                  }`}
                >
                  {message.type === "success" ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600" />
                  )}
                  <span className="text-sm font-medium">{message.text}</span>
                </motion.div>
              )}

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={submitting}
                whileTap={{ scale: 0.98 }}
                whileHover={{ scale: submitting ? 1 : 1.01 }}
                className="relative w-full py-3 bg-gradient-to-r from-[#B92013] to-[#8f180f] text-white rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-2xl shadow-[#B92013]/20 disabled:opacity-60 disabled:cursor-not-allowed transition-all overflow-hidden"
              >
                <motion.span
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
                <span className="relative flex items-center gap-2">
                  {submitting ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Upload className="w-5 h-5" />
                      Save Changes
                    </>
                  )}
                </span>
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;