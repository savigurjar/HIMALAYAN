import PageShell from "../components/PageShell";
import { CalendarButton, FilteredMatches } from "../components/Matches";
import { upcoming } from "../data/matches";

const Fixtures = () => (
  <PageShell title="Upcoming fixtures" intro="Match dates, venues and opponents for Himalayan FC Kinnaur.">
    <FilteredMatches list={upcoming} empty="New fixtures will be announced soon." />
    <div className="text-center">
      <CalendarButton />
    </div>
  </PageShell>
);

export default Fixtures;