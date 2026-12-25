import { useState } from "react";
import { Link } from "react-router";
import { MessageCircle } from "lucide-react";
import { club } from "../data/club";
import axiosClient from "../utils/axiosClient";

const input = "w-full rounded-md bg-white text-gray-900 px-4 py-3 border border-gray-200";

const CommunityForm = () => {
  const [note, setNote] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    try {
      const res = await axiosClient.post("/applications", { type: "community", ...Object.fromEntries(new FormData(form)) });
      setNote(res.data.message);
      form.reset();
    } catch (err) {
      setNote(err.response?.data?.message || "Could not send. Please try again.");
    }
  };
  return (
    <form onSubmit={submit} className="space-y-3">
      <p className="font-head uppercase text-xl">Join our community</p>
      <div className="grid sm:grid-cols-2 gap-3">
        <input className={input} name="name" placeholder="Name" maxLength={60} required />
        <input className={input} name="phoneNumber" type="tel" placeholder="Phone number" maxLength={20} required />
      </div>
      <input className={input} name="emailId" type="email" placeholder="Email" required />
      <button className="rounded-full bg-white text-club-red font-bold px-8 py-2">Submit</button>
      {note && <p role="status">{note}</p>}
    </form>
  );
};

const Footer = () => (
  <footer className="bg-club-red text-white text-sm">
    <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
      <div className="space-y-1">
        <p className="font-head uppercase text-xl">{club.name}</p>
        <p>{club.email}</p>
        <p>{club.phone}</p>
        <p>{club.address}</p>
      </div>
      <nav className="flex flex-col gap-2">
        {[["/membership", "Membership"], ["/registrations", "Registrations"], ["/jersey", "Shop"], ["/coaches", "Coaches"], ["/facilities", "Facilities"]].map(([to, label]) => (
          <Link key={to} to={to} className="hover:underline">{label}</Link>
        ))}
      </nav>
      <CommunityForm />
    </div>
    <p className="text-center pb-6">© {new Date().getFullYear()} {club.name}</p>
    {club.whatsapp && (
      <a href={`https://wa.me/${club.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 rounded-full bg-[#25D366] p-3 text-white shadow-lg">
        <MessageCircle />
      </a>
    )}
  </footer>
);

export default Footer;
