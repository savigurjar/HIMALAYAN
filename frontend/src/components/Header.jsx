// import { useState, useEffect, useRef } from "react";
// import { Link, NavLink, useLocation, useNavigate } from "react-router";
// import { useDispatch, useSelector } from "react-redux";
// import { FaEnvelope, FaFacebook, FaInstagram, FaPhone, FaYoutube } from "react-icons/fa";
// import { ChevronDown, Menu, ShoppingBag, X } from "lucide-react";
// import { logoutUser } from "../features/authSlice";
// import { club } from "../data/club";

// const nav = [
//   { label: "About us", to: "/our-club" },
//   {
//     label: "Our club",
//     items: [
//       // ["/our-club", "About us"],
//       ["/membership", "Membership"],
//       ["/registrations", "Registrations"],
//     ],
//   },
//   {
//     label: "Fixtures & results",
//     items: [
//       ["/fixtures", "Fixtures"],
//       ["/results", "Results"],
//     ],
//   },
//   { label: "Our team", to: "/team" },

//   {
//     label: "Media",
//     items: [["/gallery", "Gallery"]],
//   },
//   { label: "Instagram", to: "/news" },
// ];

// const Header = () => {
//   const { user, isAuthenticated } = useSelector((state) => state.auth);
//   const [open, setOpen] = useState(false); // mobile menu
//   const [menu, setMenu] = useState(""); // open dropdown
//   const [scrolled, setScrolled] = useState(false);
//   const dropdownRef = useRef(null);
//   const { pathname } = useLocation();
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const close = () => {
//     setOpen(false);
//     setMenu("");
//   };

//   const logout = async () => {
//     await dispatch(logoutUser());
//     close();
//     navigate("/");
//   };

//   // Close dropdowns when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//         setMenu("");
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // Close mobile menu on route change
//   useEffect(() => {
//     close();
//   }, [pathname]);

//   // Add shadow on scroll
//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   const socials = [
//     ["Instagram", club.instagram, FaInstagram],
//     ["Facebook", club.facebook, FaFacebook],
//     ["YouTube", club.youtube, FaYoutube],
//     ["Call us", club.phone && `tel:${club.phone.replace(/\s/g, "")}`, FaPhone],
//     ["Email us", club.email && `mailto:${club.email}`, FaEnvelope],
//   ].filter(([, url]) => url);

//   const account = isAuthenticated
//     ? [
//       ["/dashboard", "Dashboard"],
//       ["/profile", "Profile"],
//       ["/settings", "Settings"],
//       ...(user?.role === "admin" ? [["/admin", "Admin"]] : []),
//     ]
//     : [
//       ["/login", "Login"],
//       ["/signup", "Join"],
//     ];

//   const link =
//     "font-head uppercase tracking-wide text-sm transition-colors duration-200 hover:text-[#20A24A]";

//   return (
//     <header
//       ref={dropdownRef}
//       className={`sticky top-0 z-50 bg-gradient-to-r from-club-red to-[#6e130b] text-white transition-shadow duration-300 ${scrolled ? "shadow-lg" : "shadow-md"
//         }`}
//     >

//       <div className="border-b border-white/25">
//         <div className="max-w-6xl mx-auto pl-28 pr-4 h-9 flex items-center justify-end gap-4 text-xs">
//           {socials.map(([name, url, Icon]) => (
//             <a
//               key={name}
//               href={url}
//               target="_blank"
//               rel="noreferrer"
//               aria-label={name}
//               title={name}
//               className="hover:text-[#20A24A] transition-colors"
//             >
//               <Icon className="w-4 h-4" />
//             </a>
//           ))}

//           {/* Account dropdown */}
//           {/* <div className="relative">
//             <button
//               onClick={() => setMenu(menu === "account" ? "" : "account")}
//               aria-expanded={menu === "account"}
//               aria-haspopup="true"
//               className="flex items-center gap-1 hover:text-[#20A24A] transition-colors"
//             >
//               {isAuthenticated ? user?.name || "Account" : "Account"}
//               <ChevronDown
//                 className={`w-3 h-3 transition-transform duration-200 ${menu === "account" ? "rotate-180" : ""
//                   }`}
//               />
//             </button>

//             {menu === "account" && (
//               <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-lg shadow-xl py-1 overflow-hidden z-50">
//                 {account.map(([to, label]) => (
//                   <Link
//                     key={to}
//                     to={to}
//                     onClick={close}
//                     className="block px-4 py-2 font-head uppercase text-xs text-gray-800 hover:text-[#20A24A] hover:bg-gray-50 transition-colors"
//                   >
//                     {label}
//                   </Link>
//                 ))}
//                 {isAuthenticated && (
//                   <button
//                     onClick={logout}
//                     className="block w-full text-left px-4 py-2 font-head uppercase text-xs text-gray-800 hover:text-[#20A24A] hover:bg-gray-50 transition-colors"
//                   >
//                     Logout
//                   </button>
//                 )}
//               </div>
//             )}
//           </div> */}

//           {/* Account dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => setMenu(menu === "account" ? "" : "account")}
//               aria-expanded={menu === "account"}
//               aria-haspopup="true"
//               className="flex items-center gap-2 hover:text-[#20A24A] transition-colors"
//             >
//               {isAuthenticated ? (
//                 <>
//                   <img
//                     src={user?.profileImage || club.logo}
//                     alt={`${user?.firstName || ""} ${user?.lastName || ""}`.trim() || "Profile"}
//                     className="w-6 h-6 rounded-full object-cover border border-white/40"
//                   />
//                   <span className="hidden sm:inline max-w-[100px] truncate font-semibold">
//                     {user?.firstName} {user?.lastName}
//                   </span>
//                 </>
//               ) : (
//                 <span>Account</span>
//               )}
//               <ChevronDown
//                 className={`w-3 h-3 transition-transform duration-200 ${menu === "account" ? "rotate-180" : ""
//                   }`}
//               />
//             </button>

//             {menu === "account" && (
//               <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-xl py-1 overflow-hidden z-50">
//                 {isAuthenticated && (
//                   <div className="px-4 py-2 border-b border-gray-100">
//                     <p className="font-head uppercase text-xs text-[#71140B] truncate font-semibold">
//                       {user?.firstName} {user?.lastName}
//                     </p>
//                     {user?.emailId && (
//                       <p className="text-[11px] text-[#71140B]/70 truncate">{user.emailId}</p>
//                     )}
//                   </div>
//                 )}
//                 {account.map(([to, label]) => (
//                   <Link
//                     key={to}
//                     to={to}
//                     onClick={close}
//                     className="block px-4 py-2 font-head uppercase text-xs text-gray-800 hover:text-[#20A24A] hover:bg-gray-50 transition-colors"
//                   >
//                     {label}
//                   </Link>
//                 ))}
//                 {isAuthenticated && (
//                   <button
//                     onClick={logout}
//                     className="block w-full text-left px-4 py-2 font-head uppercase text-xs text-gray-800 hover:text-[#20A24A] hover:bg-gray-50 transition-colors"
//                   >
//                     Logout
//                   </button>
//                 )}
//               </div>
//             )}
//           </div>


//         </div>
//       </div>

//       {/* Main bar */}
//       <div className="relative max-w-6xl mx-auto px-4 h-16 flex items-center">
//         {/* Logo */}
//         <Link
//           to="/"
//           onClick={close}
//           aria-label={`${club.name} home`}
//           className="relative self-stretch w-24 shrink-0 group"
//         >
//           <span className="absolute -top-8 left-0 w-[88px] flex flex-col items-center gap-0.5 transition-transform duration-200 group-hover:scale-105">
//             <img
//               src={club.logo}
//               alt={club.name}
//               className="h-[88px] w-[88px] object-contain p-1"
//             />
//           </span>
//         </Link>

//         {/* Desktop nav + mobile nav */}
//         <nav
//           className={`${open ? "flex" : "hidden"
//             } lg:flex absolute lg:static top-full inset-x-0 flex-col lg:flex-row lg:items-center gap-4 lg:gap-8 bg-[#6e130b] lg:bg-transparent p-4 lg:p-0 lg:pl-6 rounded-b-lg lg:rounded-none shadow-xl lg:shadow-none`}

//         >
//           {nav.map((n) =>
//             n.to ? (
//               <NavLink
//                 key={n.label}
//                 to={n.to}
//                 onClick={close}
//                 className={({ isActive }) =>
//                   `${link} ${isActive ? "underline underline-offset-8" : ""
//                   }`
//                 }
//               >
//                 {n.label}
//               </NavLink>
//             ) : (
//               <div key={n.label} className="relative">
//                 <button
//                   onClick={() =>
//                     setMenu(menu === n.label ? "" : n.label)
//                   }
//                   aria-expanded={menu === n.label}
//                   aria-haspopup="true"
//                   className={`${link} flex items-center gap-1 ${n.items.some(([to]) => to === pathname)
//                     ? "underline underline-offset-8"
//                     : ""
//                     }`}
//                 >
//                   {n.label}
//                   <ChevronDown
//                     className={`w-4 h-4 transition-transform duration-200 ${menu === n.label ? "rotate-180" : ""
//                       }`}
//                   />
//                 </button>

//                 {menu === n.label && (
//                   <div className="lg:absolute left-0 top-full mt-3 lg:w-48 bg-white rounded-lg shadow-xl py-1 overflow-hidden">
//                     {n.items.map(([to, label]) => (
//                       <Link
//                         key={to}
//                         to={to}
//                         onClick={close}
//                         className="block px-4 py-2 font-head uppercase text-sm text-gray-800 hover:text-[#20A24A] hover:bg-gray-50 transition-colors"
//                       >
//                         {label}
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             )
//           )}
//         </nav>

//         {/* Shop + mobile toggle */}
//         <div className="ml-auto flex items-center gap-2 lg:gap-4">
//           <Link
//             to="/jersey"
//             onClick={close}
//             className={`${link} flex items-center gap-2`}
//           >
//             <ShoppingBag className="w-5 h-5" />
//             <span className="hidden sm:inline">Shop</span>
//           </Link>

//           <button
//             className="lg:hidden p-1 rounded-md hover:bg-white/10 hover:text-[#20A24A] transition-colors"
//             onClick={() => setOpen(!open)}
//             aria-label={open ? "Close menu" : "Open menu"}
//             aria-expanded={open}
//           >
//             {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;


import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { FaEnvelope, FaFacebook, FaInstagram, FaPhone, FaYoutube } from "react-icons/fa";
import { ChevronDown, Menu, ShoppingBag, X } from "lucide-react";
import { logoutUser } from "../features/authSlice";
import { club } from "../data/club";

const nav = [
  { label: "About us", to: "/our-club" },
  {
    label: "Our club",
    items: [
      ["/membership", "Membership"],
      ["/registrations", "Registrations"],
    ],
  },
  {
    label: "Fixtures & results",
    items: [
      ["/fixtures", "Fixtures"],
      ["/results", "Results"],
    ],
  },
  // { label: "Our team", to: "/team" },
  {
    label: "Our academy",
    items: [["/academy", "Academy"],
    ["/coaches", "Coaches"],
    ["/facilities", "Facilities"],
    ["/schedule", "Schedule"],
    ["/training", "Training"],
    ["/achievements", "Achievements"],]
  },
  {
    label: "Media",
    items: [["/gallery", "Gallery"]],
  },
  { label: "Instagram", to: "/news" },
];

const Header = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const [open, setOpen] = useState(false); // mobile menu
  const [menu, setMenu] = useState(""); // open dropdown
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const close = () => {
    setOpen(false);
    setMenu("");
  };

  const logout = async () => {
    await dispatch(logoutUser());
    close();
    navigate("/");
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenu("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    close();
  }, [pathname]);

  // Add shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const socials = [
    ["Instagram", club.instagram, FaInstagram],
    ["Facebook", club.facebook, FaFacebook],
    ["YouTube", club.youtube, FaYoutube],
    ["Call us", club.phone && `tel:${club.phone.replace(/\s/g, "")}`, FaPhone],
    ["Email us", club.email && `mailto:${club.email}`, FaEnvelope],
  ].filter(([, url]) => url);

  const account = isAuthenticated
    ? [
      ["/dashboard", "Dashboard"],
      ["/profile", "Profile"],
      ["/settings", "Settings"],
      ...(user?.role === "admin" ? [["/admin", "Admin"]] : []),
    ]
    : [
      ["/login", "Login"],
      ["/signup", "Join"],
    ];

  const link =
    "font-head uppercase tracking-wide text-sm transition-colors duration-200 hover:text-[#20A24A]";

  return (
    <header
      ref={dropdownRef}
      className={`sticky top-0 z-50 bg-gradient-to-r from-club-red to-[#6e130b] text-white transition-shadow duration-300 ${scrolled ? "shadow-lg" : "shadow-md"
        }`}
    >
      {/* Top utility bar — full width with small side padding */}
      <div className="border-b border-white/25">
        <div className="w-full px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-end gap-3 text-xs">
          {socials.map(([name, url, Icon]) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              title={name}
              className="hover:text-[#20A24A] transition-colors"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}

          {/* Account dropdown */}
          <div className="relative">
            <button
              onClick={() => setMenu(menu === "account" ? "" : "account")}
              aria-expanded={menu === "account"}
              aria-haspopup="true"
              className="flex items-center gap-2 hover:text-[#20A24A] transition-colors"
            >
              {isAuthenticated ? (
                <>
                  <img
                    src={user?.profileImage || club.logo}
                    alt={`${user?.firstName || ""} ${user?.lastName || ""}`.trim() || "Profile"}
                    className="w-6 h-6 rounded-full object-cover border border-white/40"
                  />
                  <span className="hidden sm:inline max-w-[100px] truncate font-semibold">
                    {user?.firstName} {user?.lastName}
                  </span>
                </>
              ) : (
                <span>Account</span>
              )}
              <ChevronDown
                className={`w-3 h-3 transition-transform duration-200 ${menu === "account" ? "rotate-180" : ""
                  }`}
              />
            </button>

            {menu === "account" && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-xl py-1 overflow-hidden z-50">
                {isAuthenticated && (
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="font-head uppercase text-xs text-[#71140B] truncate font-semibold">
                      {user?.firstName} {user?.lastName}
                    </p>
                    {user?.emailId && (
                      <p className="text-[11px] text-[#71140B]/70 truncate">
                        {user.emailId}
                      </p>
                    )}
                  </div>
                )}
                {account.map(([to, label]) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={close}
                    className="block px-4 py-2 font-head uppercase text-xs text-gray-800 hover:text-[#20A24A] hover:bg-gray-50 transition-colors"
                  >
                    {label}
                  </Link>
                ))}
                {isAuthenticated && (
                  <button
                    onClick={logout}
                    className="block w-full text-left px-4 py-2 font-head uppercase text-xs text-gray-800 hover:text-[#20A24A] hover:bg-gray-50 transition-colors"
                  >
                    Logout
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main bar — full width, tight edges, reduced gaps */}
      <div className="relative w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center">
        {/* Logo */}
        <Link
          to="/"
          onClick={close}
          aria-label={`${club.name} home`}
          className="relative self-stretch w-20 shrink-0 group"
        >
          <span className="absolute -top-8 left-0 w-[88px] flex flex-col items-center gap-0.5 transition-transform duration-200 group-hover:scale-105">
            <img
              src={club.logo}
              alt={club.name}
              className="h-[88px] w-[88px] object-contain p-1"
            />
          </span>
        </Link>

        {/* Desktop nav + mobile nav */}
        <nav
          className={`${open ? "flex" : "hidden"
            } lg:flex max-h-[calc(100dvh-6.25rem)] overflow-y-auto lg:max-h-none lg:overflow-visible absolute lg:static top-full inset-x-0 flex-col lg:flex-row lg:items-center gap-4 lg:gap-5 bg-[#6e130b] lg:bg-transparent p-4 lg:p-0 lg:pl-4 rounded-b-lg lg:rounded-none shadow-xl lg:shadow-none`}
        >
          {nav.map((n) =>
            n.to ? (
              <NavLink
                key={n.label}
                to={n.to}
                onClick={close}
                className={({ isActive }) =>
                  `${link} ${isActive ? "underline underline-offset-8" : ""}`
                }
              >
                {n.label}
              </NavLink>
            ) : (
              <div key={n.label} className="relative">
                <button
                  onClick={() => setMenu(menu === n.label ? "" : n.label)}
                  aria-expanded={menu === n.label}
                  aria-haspopup="true"
                  className={`${link} flex items-center gap-1 ${n.items.some(([to]) => to === pathname)
                      ? "underline underline-offset-8"
                      : ""
                    }`}
                >
                  {n.label}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${menu === n.label ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {menu === n.label && (
                  <div className="lg:absolute left-0 top-full mt-3 lg:w-48 bg-white rounded-lg shadow-xl py-1 overflow-hidden">
                    {n.items.map(([to, label]) => (
                      <Link
                        key={to}
                        to={to}
                        onClick={close}
                        className="block px-4 py-2 font-head uppercase text-sm text-gray-800 hover:text-[#20A24A] hover:bg-gray-50 transition-colors"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )
          )}
        </nav>

        {/* Shop + mobile toggle */}
        <div className="ml-auto flex items-center gap-2 lg:gap-3">
          <Link
            to="/jersey"
            onClick={close}
            className={`${link} flex items-center gap-2`}
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="hidden sm:inline">Shop</span>
          </Link>

          <button
            className="lg:hidden p-1 rounded-md hover:bg-white/10 hover:text-[#20A24A] transition-colors"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;