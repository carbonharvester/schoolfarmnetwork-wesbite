import App from './App';
import { BuyersPage, FundersPage, SchoolsPage } from './pages';
import { normalise } from './shared';
export default function Root({ path }: { path: string }) {
  const route = normalise(path);
  if (route === '/buyers/') return <BuyersPage />;
  if (route === '/funders/') return <FundersPage />;
  if (route === '/schools/') return <SchoolsPage />;
  return <App />;
}
