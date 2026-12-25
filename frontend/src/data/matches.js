import { matches } from "./club";

export const formatDate = (d) =>
  d ? new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "[Date and time]";

export const played = matches.filter((m) => m.score);
export const upcoming = matches.filter((m) => !m.score);
