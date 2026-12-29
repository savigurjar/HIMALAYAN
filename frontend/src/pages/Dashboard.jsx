import { Link } from "react-router";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { Award, Calendar, Dumbbell, MapPin, User, Users } from "lucide-react";

const links = [
  ["/profile", "My profile", "Update your details and photo", User],
  ["/training", "Training", "See training programmes", Dumbbell],
  ["/schedule", "Schedule", "See the schedule", Calendar],
  ["/coaches", "Coaches", "Meet the coaches", Users],
  ["/facilities", "Facilities", "See our facilities", MapPin],
  ["/achievements", "Achievements", "See club achievements", Award],
];

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#71140B]">
          Welcome back, {user?.firstName || "Player"}!
        </h1>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {links.map(([to, title, text, Icon], i) => (
            <motion.div key={to} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
              <Link to={to} className="block h-full rounded-2xl border border-gray-200 p-6 shadow-sm hover:border-club-red hover:shadow-xl transition">
                <Icon className="w-7 h-7 text-club-red" />
                <h2 className="mt-3 text-xl font-bold text-[#71140B]">{title}</h2>
                <p className="mt-1 text-gray-600">{text}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
