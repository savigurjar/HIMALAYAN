import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import PageShell from "../../components/PageShell";
import axiosClient from "../../utils/axiosClient";
import GalleryManager from "./GalleryManager";

const message = (err) => err.response?.data?.message || err.message;
const card = "rounded-xl border border-gray-200 p-5";
const field = "w-full rounded-lg border border-gray-300 bg-white px-4 py-2 outline-none focus:border-club-red";
const redButton = "rounded-full bg-club-red text-white font-bold px-6 py-2 hover:opacity-90 disabled:opacity-60";
const th = "px-4 py-3 text-left font-head uppercase";

const useLoad = (url) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(() => {
    axiosClient.get(url)
      .then((res) => { setData(res.data); setError(""); })
      .catch((err) => setError(message(err)));
  }, [url]);

  useEffect(() => { load(); }, [load]);
  return { data, error, setError, load };
};

const Status = ({ data, error }) =>
  error ? <p role="alert" className="text-club-red">{error}</p> : !data ? <p className="text-gray-500">Loading...</p> : null;

const Overview = () => {
  const { data, error } = useLoad("/admin/stats");
  return (
    <>
      <Status data={data} error={error} />
      {data && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[["Members", data.users], ["Admins", data.admins], ["Applications", data.applications], ["Gallery photos", data.photos]].map(([label, value]) => (
            <div key={label} className={card}>
              <p className="font-head font-bold text-4xl text-club-red">{value}</p>
              <p className="text-gray-600">{label}</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

const Users = () => {
  const me = useSelector((state) => state.auth.user);
  const [page, setPage] = useState(1);
  const { data, error, setError, load } = useLoad(`/user/admin/users?page=${page}&limit=20`);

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
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-club-red text-white">
                <tr><th className={th}>Name</th><th className={th}>Email</th><th className={th}>Role</th><th className={th}></th></tr>
              </thead>
              <tbody>
                {data.users.map((u) => {
                  const self = u.emailId === me?.emailId;
                  return (
                    <tr key={u._id} className="border-t border-gray-200">
                      <td className="px-4 py-3">{u.firstName} {u.lastName}</td>
                      <td className="px-4 py-3">{u.emailId}</td>
                      <td className="px-4 py-3">
                        <select value={u.role} disabled={self} aria-label={`Role of ${u.emailId}`} className="border border-gray-300 rounded-md px-2 py-1"
                          onChange={(e) => change(() => axiosClient.patch(`/admin/users/${u._id}/role`, { role: e.target.value }))}>
                          {["user", "coach", "admin"].map((r) => <option key={r} value={r}>{r}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right">
                        {!self && (
                          <button className="text-club-red font-bold"
                            onClick={() => window.confirm(`Delete ${u.emailId}?`) && change(() => axiosClient.delete(`/admin/users/${u._id}`))}>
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
            <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="font-bold text-club-red disabled:opacity-40">← Previous</button>
            <span>Page {data.page} of {data.totalPages || 1}</span>
            <button disabled={page >= data.totalPages} onClick={() => setPage(page + 1)} className="font-bold text-club-red disabled:opacity-40">Next →</button>
          </div>
        </>
      )}
    </div>
  );
};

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

  const list = (data?.applications || []).filter((a) => type === "all" || a.type === type);

  return (
    <div className="space-y-4">
      <Status data={data} error={error} />
      {data && (
        <>
          <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Filter applications" className={`${field} max-w-xs`}>
            {["all", "membership", "registration", "jersey", "community"].map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          {list.length === 0 && <p className="text-gray-500">No applications yet.</p>}
          <div className="grid md:grid-cols-2 gap-4">
            {list.map((a) => (
              <article key={a._id} className={`${card} space-y-1 text-sm`}>
                <div className="flex justify-between gap-2">
                  <p className="font-head font-bold uppercase text-lg">{a.name}</p>
                  <span className="rounded-full bg-club-red/10 text-club-red px-3 py-1 text-xs font-bold uppercase">{a.type}</span>
                </div>
                <p><a href={`mailto:${a.emailId}`} className="text-club-red hover:underline">{a.emailId}</a> · <a href={`tel:${a.phoneNumber}`} className="hover:underline">{a.phoneNumber}</a></p>
                {a.option && <p>{a.option}</p>}
                {a.message && <p className="text-gray-600">{a.message}</p>}
                <div className="flex justify-between pt-2 text-xs text-gray-500">
                  <span>{new Date(a.createdAt).toLocaleDateString("en-IN")}</span>
                  <button onClick={() => remove(a._id)} className="text-club-red font-bold">Delete</button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const AddAccount = () => {
  const [note, setNote] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    try {
      const res = await axiosClient.post("/user/admin/signup", Object.fromEntries(new FormData(form)));
      setNote(res.data.message);
      form.reset();
    } catch (err) {
      setNote(message(err));
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3 max-w-md">
      <input className={field} name="firstName" placeholder="First name" minLength={3} maxLength={20} required />
      <input className={field} name="emailId" type="email" placeholder="Email" required />
      <input className={field} name="password" type="password" placeholder="Password (8+, A-z, number, symbol)" minLength={8} autoComplete="new-password" required />
      <select className={field} name="role" defaultValue="coach" aria-label="Role">
        {["user", "coach", "admin"].map((r) => <option key={r} value={r}>{r}</option>)}
      </select>
      <button className={redButton}>Create account</button>
      {note && <p role="status" className="text-sm">{note}</p>}
    </form>
  );
};

const tabs = [
  ["overview", "Overview", Overview],
  ["users", "Members", Users],
  ["applications", "Applications", Applications],
  ["gallery", "Gallery", GalleryManager],
  ["add", "Add account", AddAccount],
];

const Admin = () => {
  const [active, setActive] = useState("overview");
  const Current = tabs.find(([id]) => id === active)[2];

  return (
    <PageShell title="Admin panel">
      <div className="flex flex-wrap gap-2">
        {tabs.map(([id, label]) => (
          <button key={id} onClick={() => setActive(id)}
            className={`rounded-full px-5 py-2 font-head uppercase text-sm border ${active === id ? "bg-club-red text-white border-club-red" : "border-gray-300 hover:border-club-red hover:text-club-red"}`}>
            {label}
          </button>
        ))}
      </div>
      <Current />
    </PageShell>
  );
};

export default Admin;
