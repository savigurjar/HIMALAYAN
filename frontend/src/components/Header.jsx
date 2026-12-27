import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { FaEnvelope, FaFacebook, FaInstagram, FaPhone, FaYoutube } from "react-icons/fa";
import { ChevronDown, Menu, ShoppingBag, X } from "lucide-react";
import { logoutUser } from "../features/authSlice";
import { club } from "../data/club";

const nav = [
  { label: "Our club", items: [["/our-club", "About us"], ["/membership", "Membership"], ["/registrations", "Registrations"]] },
  { label: "Fixtures & results", items: [["/fixtures", "Fixtures"], ["/results", "Results"]] },
  { label: "Our team", to: "/team" },
  { label: "Media", items: [["/gallery", "Gallery"]] },
  { label: "Instagram", to: "/news" },
];

const Header = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const [open, setOpen] = useState(false); // phone menu
  const [menu, setMenu] = useState(""); // open dropdown
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const close = () => { setOpen(false); setMenu(""); };
  const logout = async () => {
    await dispatch(logoutUser());
    close();
    navigate("/");
  };

  const socials = [
    ["Instagram", club.instagram, FaInstagram],
    ["Facebook", club.facebook, FaFacebook],
    ["YouTube", club.youtube, FaYoutube],
    ["Call us", club.phone && `tel:${club.phone.replace(/\s/g, "")}`, FaPhone],
    ["Email us", club.email && `mailto:${club.email}`, FaEnvelope],
  ].filter(([, url]) => url);
  const account = isAuthenticated
    ? [["/dashboard", "Dashboard"], ["/profile", "Profile"], ["/settings", "Settings"], ...(user?.role === "admin" ? [["/admin", "Admin"]] : [])]
    : [["/login", "Login"], ["/signup", "Join"]];
  const link = "font-head uppercase tracking-wide text-sm hover:text-white/70";

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-club-red to-[#6e130b] text-white shadow-md">
      {/* top strip: social and account links */}
      <div className="border-b border-white/25">
        <div className="max-w-6xl mx-auto pl-28 pr-4 h-9 flex items-center justify-end gap-4 text-xs">
          {socials.map(([name, url, Icon]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name} title={name} className="hover:text-white/70">
              <Icon className="w-4 h-4" />
            </a>
          ))}
          {account.map(([to, label]) => <Link key={to} to={to} onClick={close} className="hover:underline">{label}</Link>)}
          {isAuthenticated && <button onClick={logout} className="hover:underline">Logout</button>}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center">
        <Link to="/" onClick={close} aria-label={`${club.name} home`} className="relative self-stretch w-24 shrink-0">
          <img src={club.logo} alt={club.name} className="absolute -top-7 left-0 h-[88px] w-[88px] rounded-full bg-white shadow-lg" />
        </Link>

        <nav className={`${open ? "flex" : "hidden"} lg:flex absolute lg:static top-full inset-x-0 flex-col lg:flex-row lg:items-center gap-4 lg:gap-8 bg-[#6e130b] lg:bg-transparent p-4 lg:p-0 lg:pl-6`}>
          {nav.map((n) => n.to ? (
            <NavLink key={n.label} to={n.to} onClick={close} className={({ isActive }) => `${link} ${isActive ? "underline underline-offset-8" : ""}`}>{n.label}</NavLink>
          ) : (
            <div key={n.label} className="relative">
              <button onClick={() => setMenu(menu === n.label ? "" : n.label)} aria-expanded={menu === n.label}
                className={`${link} flex items-center gap-1 ${n.items.some(([to]) => to === pathname) ? "underline underline-offset-8" : ""}`}>
                {n.label} <ChevronDown className="w-4 h-4" />
              </button>
              {menu === n.label && (
                <div className="lg:absolute left-0 top-full mt-3 lg:w-48 bg-white rounded-lg shadow-xl py-1">
                  {n.items.map(([to, label]) => (
                    <Link key={to} to={to} onClick={close} className="block px-4 py-2 font-head uppercase text-sm text-gray-800 hover:text-club-red">{label}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <Link to="/jersey" onClick={close} className={`${link} ml-auto flex items-center gap-2`}>
          <ShoppingBag className="w-5 h-5" /> Shop
        </Link>
        <button className="lg:hidden ml-4" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
};

export default Header;