import { useState } from "react";
import { Link } from "react-router";
import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa6";
import { club } from "../data/club";
import axiosClient from "../utils/axiosClient";

const input =
  "w-full rounded-md bg-white/95 text-gray-900 px-4 py-2.5 border border-transparent focus:border-[#20A24A] focus:outline-none focus:ring-2 focus:ring-[#20A24A]/30 transition placeholder:text-gray-400 text-sm";

const linkCls =
  "text-white/80 hover:text-[#20A24A] transition-colors duration-200 w-fit";

const CommunityForm = () => {
  const [note, setNote] = useState("");
  const [status, setStatus] = useState(""); // "", "success", "error"
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setLoading(true);
    setNote("");
    try {
      const res = await axiosClient.post("/applications", {
        type: "community",
        ...Object.fromEntries(new FormData(form)),
      });
      setNote(res.data.message || "Thanks! We'll be in touch.");
      setStatus("success");
      form.reset();
    } catch (err) {
      setNote(
        err.response?.data?.message || "Could not send. Please try again."
      );
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <div>
        <p className="font-head uppercase text-xl tracking-wide">
          Join our community
        </p>
        <p className="text-white/70 text-xs mt-1">
          Get updates on trials, fixtures and club news.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <input
          className={input}
          name="name"
          placeholder="Name"
          maxLength={60}
          required
        />
        <input
          className={input}
          name="phoneNumber"
          type="tel"
          placeholder="Phone number"
          maxLength={20}
          required
        />
      </div>
      <input
        className={input}
        name="emailId"
        type="email"
        placeholder="Email"
        required
      />
      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-white text-club-red font-bold px-8 py-2 hover:bg-[#20A24A] hover:text-white transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? "Sending…" : "Submit"}
      </button>
      {note && (
        <p
          role={status === "error" ? "alert" : "status"}
          aria-live="polite"
          className={`text-sm ${
            status === "error" ? "text-red-200" : "text-[#20A24A]"
          }`}
        >
          {note}
        </p>
      )}
    </form>
  );
};

const Footer = () => {
  const socials = [
    ["Instagram", club.instagram, FaInstagram],
    ["Facebook", club.facebook, FaFacebook],
    ["YouTube", club.youtube, FaYoutube],
    ["X", club.twitter, FaXTwitter],
    ["LinkedIn", club.linkedin, FaLinkedinIn],
  ].filter(([, url]) => url);

  const quickLinks = [
    ["/membership", "Membership"],
    ["/registrations", "Registrations"],
    ["/jersey", "Shop"],
    ["/coaches", "Coaches"],
    ["/facilities", "Facilities"],
  ];

  const hasAddress = club.address && !club.address.startsWith("[");

  return (
    <footer className="bg-club-red text-white text-sm ">
      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-12 gap-8 -ml-6 md:-ml-0">
        {/* Brand */}
        <div className="md:col-span-4 space-y-3">
          <div className="flex items-center gap-3">
            <img
              src={club.logo}
              alt={club.name}
              className="h-16 w-16 object-contain shrink-0"
            />
            <p className="font-head uppercase text-2xl leading-none">
              {club.name}
            </p>
          </div>
          <p className="text-white/70 max-w-xs ml-2">
            Building the beautiful game in the mountains.
          </p>
          <div className="flex gap-4 pt-1 ml-2">
            {socials.map(([name, url, Icon]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                title={name}
                className="text-white/80 hover:text-[#20A24A] transition-colors"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <nav
          className="md:col-span-2 flex flex-col gap-2"
          aria-label="Quick links"
        >
          <p className="font-head uppercase text-xs tracking-widest text-white/60">
            Explore
          </p>
          {quickLinks.map(([to, label]) => (
            <Link key={to} to={to} className={linkCls}>
              {label}
            </Link>
          ))}
        </nav>

        {/* Contact */}
        <div className="md:col-span-3 flex flex-col gap-2">
          <p className="font-head uppercase text-xs tracking-widest text-white/60">
            Contact
          </p>
          {club.email && (
            <a href={`mailto:${club.email}`} className={`${linkCls} break-all`}>
              {club.email}
            </a>
          )}
          {club.phone && (
            <a
              href={`tel:${club.phone.replace(/\s/g, "")}`}
              className={linkCls}
            >
              {club.phone}
            </a>
          )}
          {hasAddress && <p className="text-white/80">{club.address}</p>}
        </div>

        {/* Community form */}
        <div className="md:col-span-3">
          <CommunityForm />
        </div>
      </div>

      <p className="text-center border-t border-white/25 mx-4 py-6 text-white/70">
        © {new Date().getFullYear()} {club.name}. All rights reserved.
      </p>

      {club.whatsapp && (
        <a
          href={`https://wa.me/${club.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed bottom-5 right-5 z-40 rounded-full bg-[#25D366] p-3 text-white shadow-lg hover:scale-105 hover:shadow-xl transition-transform"
        >
          <FaWhatsapp className="w-6 h-6" />
        </a>
      )}
    </footer>
  );
};

export default Footer;