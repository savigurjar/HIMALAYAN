import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import axiosClient from "../../utils/axiosClient";
import GalleryManager from "./GalleryManager";
import MatchManager from "./MatchManager";

/* ---------- helpers ---------- */
const message = (err) => err.response?.data?.message || err.message;

const card =
  "rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md";

const field =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 outline-none focus:border-club-red focus:ring-2 focus:ring-club-red/20 transition";

const redButton =
  "rounded-full bg-gradient-to-r from-club-red to-[#8f180f] text-white font-bold px-6 py-2.5 hover:opacity-90 disabled:opacity-60 shadow-md hover:shadow-lg transition";

const th = "px-4 py-3 text-left font-head uppercase text-xs tracking-wider";

/* ---------- data hook ---------- */
const useLoad = (url) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(() => {
    axiosClient
      .get(url)
      .then((res) => {
        setData(res.data);
        setError("");
      })
      .catch((err) => setError(message(err)));
  }, [url]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, error, setError, load };
};

const Status = ({ data, error }) =>
  error ? (
    <p role="alert" className="text-club-red font-medium">
      {error}
    </p>
  ) : !data ? (
    <div className="flex items-center gap-3 text-gray-500">
      <span className="h-4 w-4 rounded-full border-2 border-club-red border-t-transparent animate-spin" />
      Loading...
    </div>
  ) : null;

/* ---------- Overview ---------- */
const Overview = () => {
  const { data, error } = useLoad("/admin/stats");

  const stats = data
    ? [
      ["Members", data.users, "from-club-red to-[#8f180f]"],
      ["Admins", data.admins, "from-[#71140B] to-[#B92013]"],
      ["Applications", data.applications, "from-[#20A24A] to-[#0f6b2e]"],
      ["Gallery items", data.photos, "from-gray-700 to-gray-900"],
    ]
    : [];

  return (
    <>
      <Status data={data} error={error} />
      {data && (
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {stats.map(([label, value, grad]) => (
            <motion.div
              key={label}
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: { opacity: 1, y: 0 },
              }}
              whileHover={{ y: -4 }}
              className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${grad}`}
              />
              <p className="font-head font-extrabold text-4xl text-[#71140B]">
                {value}
              </p>
              <p className="mt-1 text-sm text-gray-600">{label}</p>
            </motion.div>
          ))}
        </motion.div>
      )}
    </>
  );
};

/* ---------- Users ---------- */
const Users = () => {
  const me = useSelector((state) => state.auth.user);
  const [page, setPage] = useState(1);
  const { data, error, setError, load } = useLoad(
    `/user/admin/users?page=${page}&limit=20`
  );

  const change = async (request) => {
    try {
      await request();
      load();
    } catch (err) {
      setError(message(err));
    }
  };

  return (
    <div className="space-y-4">
      <Status data={data} error={error} />
      {data && (
        <>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-gradient-to-r from-club-red to-[#6e130b] text-white">
                <tr>
                  <th className={th}>Name</th>
                  <th className={th}>Email</th>
                  <th className={th}>Role</th>
                  <th className={th}></th>
                </tr>
              </thead>
              <tbody>
                {data.users.map((u) => {
                  const self = u.emailId === me?.emailId;
                  return (
                    <tr
                      key={u._id}
                      className="border-t border-gray-200 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-4 py-3 font-medium">
                        {u.firstName} {u.lastName}
                      </td>
                      <td className="px-4 py-3 text-gray-600">{u.emailId}</td>
                      <td className="px-4 py-3">
                        <select
                          value={u.role}
                          disabled={self}
                          aria-label={`Role of ${u.emailId}`}
                          className="border border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:border-club-red disabled:opacity-60"
                          onChange={(e) =>
                            change(() =>
                              axiosClient.patch(`/admin/users/${u._id}/role`, {
                                role: e.target.value,
                              })
                            )
                          }
                        >
                          {["user", "coach", "admin"].map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right">
                        {!self && (
                          <button
                            className="text-club-red font-bold hover:underline"
                            onClick={() =>
                              window.confirm(`Delete ${u.emailId}?`) &&
                              change(() =>
                                axiosClient.delete(`/admin/users/${u._id}`)
                              )
                            }
                          >
                            Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between text-sm">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="font-bold text-club-red disabled:opacity-40 hover:underline"
            >
              ← Previous
            </button>
            <span className="rounded-full bg-gray-100 px-4 py-1">
              Page {data.page} of {data.totalPages || 1}
            </span>
            <button
              disabled={page >= data.totalPages}
              onClick={() => setPage(page + 1)}
              className="font-bold text-club-red disabled:opacity-40 hover:underline"
            >
              Next →
            </button>
          </div>
        </>
      )}
    </div>
  );
};

/* ---------- Applications ---------- */
const Applications = () => {
  const { data, error, setError, load } = useLoad("/applications");
  const [type, setType] = useState("all");

  const remove = async (id) => {
    if (!window.confirm("Delete this application?")) return;
    try {
      await axiosClient.delete(`/admin/applications/${id}`);
      load();
    } catch (err) {
      setError(message(err));
    }
  };

  const list = (data?.applications || []).filter(
    (a) => type === "all" || a.type === type
  );

  return (
    <div className="space-y-4">
      <Status data={data} error={error} />
      {data && (
        <>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            aria-label="Filter applications"
            className={`${field} max-w-xs`}
          >
            {["all", "membership", "registration", "jersey", "community"].map(
              (t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              )
            )}
          </select>

          {list.length === 0 && (
            <p className="text-gray-500">No applications yet.</p>
          )}

          <motion.div
            layout
            className="grid md:grid-cols-2 gap-4"
          >
            <AnimatePresence>
              {list.map((a) => (
                <motion.article
                  key={a._id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className={`${card} min-w-0 space-y-1 text-sm [overflow-wrap:anywhere]`}
                >
                  <div className="flex justify-between gap-2">
                    <p className="font-head font-bold uppercase text-lg text-[#71140B]">
                      {a.name}
                    </p>
                    <span className="rounded-full bg-club-red/10 text-club-red px-3 py-1 text-xs font-bold uppercase">
                      {a.type}
                    </span>
                  </div>
                  <p>
                    <a
                      href={`mailto:${a.emailId}`}
                      className="text-club-red hover:underline"
                    >
                      {a.emailId}
                    </a>{" "}
                    ·{" "}
                    <a href={`tel:${a.phoneNumber}`} className="hover:underline">
                      {a.phoneNumber}
                    </a>
                  </p>
                  {a.address && <p className="text-gray-600">Address: {a.address}</p>}
                  {a.option && <p>{a.option}</p>}
                  {a.message && <p className="text-gray-600">{a.message}</p>}
                  <div className="flex justify-between pt-2 text-xs text-gray-500">
                    <span>{new Date(a.createdAt).toLocaleDateString("en-IN")}</span>
                    <button
                      onClick={() => remove(a._id)}
                      className="text-club-red font-bold hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </div>
  );
};

/* ---------- Add account ---------- */
const AddAccount = () => {
  const [note, setNote] = useState("");
  const [ok, setOk] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    try {
      const res = await axiosClient.post(
        "/user/admin/signup",
        Object.fromEntries(new FormData(form))
      );
      setNote(res.data.message);
      setOk(true);
      form.reset();
    } catch (err) {
      setNote(message(err));
      setOk(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3 max-w-md">
      <input
        className={field}
        name="firstName"
        placeholder="First name"
        minLength={3}
        maxLength={20}
        required
      />
      <input
        className={field}
        name="emailId"
        type="email"
        placeholder="Email"
        required
      />
      <input
        className={field}
        name="password"
        type="password"
        placeholder="Password (8+, A-z, number, symbol)"
        minLength={8}
        autoComplete="new-password"
        required
      />
      <select
        className={field}
        name="role"
        defaultValue="coach"
        aria-label="Role"
      >
        {["user", "coach", "admin"].map((r) => (
          <option key={r} value={r}>
            {r}
          </option>
        ))}
      </select>
      <button className={redButton}>Create account</button>
      {note && (
        <p
          role="status"
          className={`text-sm font-medium ${ok ? "text-[#0f6b2e]" : "text-club-red"
            }`}
        >
          {note}
        </p>
      )}
    </form>
  );
};

/* ---------- Tabs / shell ---------- */
const tabs = [
  ["overview", "Overview", Overview],
  ["users", "Members", Users],
  ["applications", "Applications", Applications],
  ["gallery", "Gallery", GalleryManager],
    ["matches", "Matches", MatchManager],
  ["add", "Add account", AddAccount],
];

const Admin = () => {
  const [active, setActive] = useState("overview");
  const Current = tabs.find(([id]) => id === active)[2];

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Header band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-club-red via-[#8f180f] to-[#6e130b] text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#20A24A_0,transparent_45%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff12_1px,transparent_1px),linear-gradient(to_bottom,#ffffff12_1px,transparent_1px)] bg-[size:48px_48px]" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 py-12 md:py-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-head uppercase tracking-[0.3em] text-xs text-white/75"
          >
            Himalayan FC Kinnaur
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mt-2 text-3xl md:text-5xl font-extrabold"
          >
            Admin panel
          </motion.h1>
          <p className="mt-3 text-white/80">
            Manage members, applications, gallery and accounts.
          </p>
        </div>
      </section>

      {/* Tabs + content */}
      <div className="max-w-6xl mx-auto px-4 -mt-8 relative pb-16">
        <div className="rounded-3xl bg-white shadow-xl border border-gray-200 p-4 md:p-8">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2">
            {tabs.map(([id, label]) => {
              const isActive = active === id;
              return (
                <button
                  key={id}
                  onClick={() => setActive(id)}
                  className={`relative rounded-full px-5 py-2 font-head uppercase text-sm border transition-all ${isActive
                      ? "text-white border-transparent"
                      : "border-gray-300 text-gray-700 hover:border-club-red hover:text-club-red"
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="admin-tab-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-club-red to-[#8f180f] shadow-md"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>

          {/* Content */}
          <div className="mt-6 md:mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <Current />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Admin;