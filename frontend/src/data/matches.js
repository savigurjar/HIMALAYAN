import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";

export const formatDate = (d) =>
  d ? new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "[Date and time]";

// components on the same page share one request
let pending = null;
const fetchMatches = () => {
  pending ??= axiosClient.get("/matches").finally(() => (pending = null));
  return pending;
};

// matches added in the admin panel: with a score = result, without = fixture
const useMatches = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMatches()
      .then((res) => setMatches(res.data.matches || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return {
    loading,
    upcoming: matches.filter((m) => !m.score),
    played: matches.filter((m) => m.score),
  };
};

export default useMatches;