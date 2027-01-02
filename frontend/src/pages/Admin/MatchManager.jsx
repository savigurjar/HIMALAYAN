import { useEffect, useState } from "react";
import axiosClient from "../../utils/axiosClient";

const field =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 outline-none focus:border-club-red focus:ring-2 focus:ring-club-red/20";

const empty = { competition: "", opponent: "", date: "", venue: "", score: "", aiffLink: "", opponentLogo: "" };

const message = (err) => err.response?.data?.message || err.message;

// the date box needs local time like 2027-01-10T16:00
const toInput = (iso) => {
  const d = new Date(iso);
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

// uploads the logo to Cloudinary, using the same signature as the gallery
const uploadLogo = async (file) => {
  const { data } = await axiosClient.post("/gallery/sign", { type: "image" });
  const body = new FormData();
  Object.entries(data.fields).forEach(([k, v]) => body.append(k, v));
  body.append("file", file);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${data.cloudName}/image/upload`, { method: "POST", body });
  const result = await res.json();
  if (!res.ok) throw new Error(result.error?.message || "Logo upload failed");
  return result.secure_url.replace("/upload/", "/upload/f_auto,q_auto,c_limit,w_200/");
};

const MatchManager = () => {
  const [matches, setMatches] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  const load = () =>
    axiosClient
      .get("/matches")
      .then((res) => setMatches(res.data.matches || []))
      .catch((err) => setNote(message(err)));

  useEffect(() => {
    load();
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const pickLogo = async (e) => {
    const input = e.target;
    const file = input.files[0];
    if (!file) return;
    setBusy(true);
    setNote("Uploading logo...");
    try {
      const url = await uploadLogo(file);
      setForm((f) => ({ ...f, opponentLogo: url }));
      setNote("Logo uploaded. Now save the match.");
    } catch (err) {
      setNote(message(err));
    } finally {
      input.value = "";
      setBusy(false);
    }
  };

  const reset = () => {
    setForm(empty);
    setEditId(null);
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setNote("");
    try {
      const body = { ...form, date: new Date(form.date).toISOString() };
      if (editId) await axiosClient.patch(`/matches/${editId}`, body);
      else await axiosClient.post("/matches", body);
      setNote(editId ? "Match updated" : "Match added");
      reset();
      await load();
    } catch (err) {
      setNote(message(err));
    } finally {
      setBusy(false);
    }
  };

  const edit = (m) => {
    setEditId(m._id);
    setForm({ ...empty, ...Object.fromEntries(Object.keys(empty).map((k) => [k, m[k] || ""])), date: toInput(m.date) });
    setNote("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (m) => {
    if (!window.confirm(`Delete match against ${m.opponent}?`)) return;
    try {
      await axiosClient.delete(`/matches/${m._id}`);
      if (editId === m._id) reset();
      await load();
    } catch (err) {
      setNote(message(err));
    }
  };

  return (
    <div className="space-y-8">
      <form onSubmit={submit} className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-2xl">
        <input className={field} name="competition" value={form.competition} onChange={change} placeholder="Competition (e.g. State League)" maxLength={60} required />
        <input className={field} name="opponent" value={form.opponent} onChange={change} placeholder="Opponent team" maxLength={60} required />
        <input className={field} name="date" type="datetime-local" value={form.date} onChange={change} aria-label="Date and time" required />
        <input className={field} name="venue" value={form.venue} onChange={change} placeholder="Venue" maxLength={100} required />
        <input className={field} name="score" value={form.score} onChange={change} placeholder="Score, e.g. 2-1 (after match)" pattern="\d{1,2}-\d{1,2}" />
        <input className={field} name="aiffLink" type="url" value={form.aiffLink} onChange={change} placeholder="AIFF link (optional)" />
        <div className="sm:col-span-2 flex flex-wrap items-center gap-3 text-sm">
          <label className="min-w-0 w-full sm:w-auto">
            <span className="block font-bold mb-1">Opponent logo (optional)</span>
                       <input type="file" accept="image/png,image/jpeg,image/webp" onChange={pickLogo} disabled={busy} className="max-w-full text-gray-600 file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-club-red file:px-5 file:py-2.5 file:font-bold file:text-white hover:file:opacity-90 disabled:opacity-60" />
            {/* <input type="file" accept="image/png,image/jpeg,image/webp" onChange={pickLogo} disabled={busy} className="max-w-full" /> */}
          </label>
          {form.opponentLogo && (
            <>
              <img src={form.opponentLogo} alt="Opponent logo" className="h-14 w-14 object-contain" />
              <button type="button" onClick={() => setForm({ ...form, opponentLogo: "" })} className="font-bold text-gray-600 hover:underline">
                Remove logo
              </button>
            </>
          )}
        </div>
        <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
          <button disabled={busy} className="rounded-full bg-club-red text-white font-bold px-6 py-2.5 disabled:opacity-60">
            {editId ? "Save changes" : "Add match"}
          </button>
          {editId && (
            <button type="button" onClick={reset} className="font-bold text-gray-600 hover:underline">
              Cancel
            </button>
          )}
          {note && <p role="status" className="text-sm font-medium text-gray-700">{note}</p>}
        </div>
      </form>

      {matches.length === 0 && <p className="text-gray-500">No matches yet.</p>}

      <div className="grid md:grid-cols-2 gap-4">
        {matches.map((m) => (
          <article key={m._id} className="rounded-2xl border border-gray-200 p-5 shadow-sm text-sm space-y-1 min-w-0 [overflow-wrap:anywhere]">
            {m.opponentLogo && <img src={m.opponentLogo} alt="" className="h-12 w-12 object-contain" />}
            <p className="font-head font-bold uppercase text-lg text-[#71140B]">vs {m.opponent}</p>
            <p>{m.competition}</p>
            <p className="text-gray-600">
              {new Date(m.date).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })} · {m.venue}
            </p>
            <p className="font-bold">{m.score ? `Result: ${m.score}` : "Not played yet"}</p>
            <div className="flex gap-4 pt-2">
              <button onClick={() => edit(m)} className="font-bold text-club-red hover:underline">Edit / add score</button>
              <button onClick={() => remove(m)} className="font-bold text-gray-500 hover:underline">Delete</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default MatchManager;