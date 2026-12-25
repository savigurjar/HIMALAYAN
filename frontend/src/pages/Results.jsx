import PageShell from "../components/PageShell";
import { FilteredMatches } from "../components/Matches";
import { played } from "../data/matches";

const Results = () => (
  <PageShell title="Results">
    <FilteredMatches list={[...played].reverse()} empty="No results yet." />
  </PageShell>
);

export default Results;
