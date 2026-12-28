import React from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import {
  Trophy, Target, Calendar, Activity, Award,
  TrendingUp, Users, BarChart, Clock, Star, TrendingDown
} from "lucide-react";

const RED = "#B92013";

/* ---------- animation variants ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const card =
  "bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300";

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);

  const stats = [
    { title: "Training Sessions", value: "24", icon: Activity, change: "+12%", trend: "up" },
    { title: "Current Streak", value: "15 days", icon: Trophy, change: "+3 days", trend: "up" },
    { title: "Goals Achieved", value: "8/12", icon: Target, change: "+2 this week", trend: "up" },
    { title: "Next Session", value: "Tomorrow", icon: Calendar, change: "9:00 AM", trend: "neutral" },
  ];

  const recentActivities = [
    { title: "Morning Training Session", time: "Today, 9:00 AM", status: "completed", coach: "Coach Sharma" },
    { title: "Strength Training", time: "Yesterday, 4:00 PM", status: "completed", coach: "Coach Singh" },
    { title: "Cardio Session", time: "Tomorrow, 7:00 AM", status: "upcoming", coach: "Coach Patel" },
    { title: "Skill Development", time: "Tomorrow, 3:00 PM", status: "upcoming", coach: "Coach Verma" },
  ];

  const quickActions = [
    { label: "Schedule Training", icon: Calendar },
    { label: "View Progress", icon: TrendingUp },
    { label: "Book Facilities", icon: Trophy },
    { label: "Meet Coaches", icon: Users },
    { label: "Set New Goal", icon: Target },
    { label: "Review Performance", icon: Star },
  ];

  const events = [
    { title: "Inter-Academy Tournament", date: "Sat, Dec 15 • 10:00 AM" },
    { title: "Fitness Assessment", date: "Mon, Dec 18 • 9:00 AM" },
    { title: "Coach Workshop", date: "Wed, Dec 20 • 3:00 PM" },
  ];

  const achievements = [
    { title: "Perfect Attendance", detail: "30 days streak", icon: Trophy },
    { title: "Personal Best", detail: "New record in 100m sprint", icon: Star },
    { title: "Consistency Award", detail: "4 weeks of perfect training", icon: Award },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* decorative background blobs */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-32 -left-32 w-80 h-80 rounded-full bg-[#B92013]/8 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/3 -right-32 w-80 h-80 rounded-full bg-[#20A24A]/8 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 py-8">
        {/* ---------- Header ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-[#B92013] to-[#71140B] bg-clip-text text-transparent">
              Welcome back, {user?.firstName || "Athlete"}!
            </h1>
            <p className="text-gray-600 mt-1">
              Here's your training overview and progress
            </p>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-sm text-gray-500 bg-white/70 backdrop-blur-sm border border-gray-200 rounded-full px-4 py-1.5 w-fit"
          >
            Last login: Today, 10:30 AM
          </motion.p>
        </motion.div>

        {/* ---------- Stats ---------- */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="group relative bg-white rounded-2xl p-6 border border-gray-200 hover:border-[#B92013]/50 transition-all shadow-sm hover:shadow-xl overflow-hidden"
            >
              {/* hover gradient wash */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#B92013]/5 via-transparent to-[#20A24A]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-[#B92013]/15 to-[#8f180f]/10 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-6 h-6 text-[#B92013]" />
                </div>
                <div
                  className={`flex items-center gap-1 text-sm font-medium ${
                    stat.trend === "up"
                      ? "text-green-600"
                      : stat.trend === "down"
                      ? "text-red-600"
                      : "text-gray-500"
                  }`}
                >
                  {stat.trend === "up" && <TrendingUp className="w-4 h-4" />}
                  {stat.trend === "down" && <TrendingDown className="w-4 h-4" />}
                  <span>{stat.change}</span>
                </div>
              </div>

              <h3 className="relative text-2xl font-extrabold text-[#71140B] mb-1">
                {stat.value}
              </h3>
              <p className="relative text-gray-600">{stat.title}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* ---------- Main grid ---------- */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* ===== Left column ===== */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Activities */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className={card}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[#71140B] flex items-center gap-2">
                  <span className="p-2 rounded-lg bg-[#B92013]/10">
                    <Activity className="w-5 h-5 text-[#B92013]" />
                  </span>
                  Recent Activities
                </h2>
                <button className="text-sm text-[#B92013] hover:underline font-medium">
                  View All
                </button>
              </div>

              <div className="space-y-3">
                {recentActivities.map((activity, i) => (
                  <motion.div
                    key={activity.title}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-[#B92013]/8 transition-colors border border-transparent hover:border-[#B92013]/20"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`w-2.5 h-2.5 mt-2 rounded-full shrink-0 ${
                          activity.status === "completed"
                            ? "bg-green-500"
                            : "bg-[#B92013] animate-pulse"
                        }`}
                      />
                      <div>
                        <h4 className="font-semibold text-[#71140B]">
                          {activity.title}
                        </h4>
                        <p className="text-sm text-gray-600">
                          Coach: {activity.coach} • {activity.time}
                        </p>
                      </div>
                    </div>
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                        activity.status === "completed"
                          ? "bg-green-100 text-green-800"
                          : "bg-[#B92013]/15 text-[#B92013]"
                      }`}
                    >
                      {activity.status}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Progress */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className={card}
            >
              <h2 className="text-xl font-bold text-[#71140B] mb-6 flex items-center gap-2">
                <span className="p-2 rounded-lg bg-[#B92013]/10">
                  <BarChart className="w-5 h-5 text-[#B92013]" />
                </span>
                Progress Overview
              </h2>
              <div className="h-64 flex items-center justify-center text-gray-500 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-dashed border-gray-200">
                <div className="text-center">
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <BarChart className="w-12 h-12 mx-auto mb-2 opacity-50 text-[#B92013]" />
                  </motion.div>
                  <p>Progress chart will be displayed here</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ===== Right sidebar ===== */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className={card}
            >
              <h2 className="text-xl font-bold text-[#71140B] mb-6 flex items-center gap-2">
                <span className="p-2 rounded-lg bg-[#B92013]/10">
                  <Target className="w-5 h-5 text-[#B92013]" />
                </span>
                Quick Actions
              </h2>
              <div className="space-y-3">
                {quickActions.map((action, i) => (
                  <motion.button
                    key={action.label}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center gap-3 p-3 text-left rounded-xl bg-gray-50 hover:bg-[#B92013]/10 transition-colors group/action border border-transparent hover:border-[#B92013]/20"
                  >
                    <action.icon className="w-5 h-5 text-[#B92013] group-hover/action:scale-110 transition-transform" />
                    <span className="text-[#71140B] font-medium group-hover/action:underline">
                      {action.label}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Upcoming Events */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className={card}
            >
              <h2 className="text-xl font-bold text-[#71140B] mb-6 flex items-center gap-2">
                <span className="p-2 rounded-lg bg-[#B92013]/10">
                  <Clock className="w-5 h-5 text-[#B92013]" />
                </span>
                Upcoming Events
              </h2>
              <div className="space-y-3">
                {events.map((event, i) => (
                  <motion.div
                    key={event.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ scale: 1.02 }}
                    className="p-3 bg-gradient-to-r from-[#B92013]/10 to-[#B92013]/5 rounded-xl border border-[#B92013]/25"
                  >
                    <div className="text-sm font-semibold text-[#71140B]">
                      {event.title}
                    </div>
                    <div className="text-xs text-gray-600 mt-1">{event.date}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className={card}
            >
              <h2 className="text-xl font-bold text-[#71140B] mb-6 flex items-center gap-2">
                <span className="p-2 rounded-lg bg-[#B92013]/10">
                  <Award className="w-5 h-5 text-[#B92013]" />
                </span>
                Recent Achievements
              </h2>
              <div className="space-y-3">
                {achievements.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-3 p-3 bg-[#B92013]/8 rounded-xl border border-transparent hover:border-[#B92013]/25 transition"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-[#B92013]/25 to-[#8f180f]/15 rounded-full flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-[#B92013]" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#71140B]">
                        {item.title}
                      </div>
                      <div className="text-xs text-gray-600">{item.detail}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;