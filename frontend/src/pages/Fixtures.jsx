import PageShell from "../components/PageShell";
import { CalendarButton, FilteredMatches } from "../components/Matches";
import { upcoming } from "../data/matches";

const Fixtures = () => (
  <PageShell title="Upcoming fixtures">
    <FilteredMatches list={upcoming} empty="New fixtures will be announced soon." />
    <div className="text-center"><CalendarButton /></div>
  </PageShell>
);

export default Fixtures;
