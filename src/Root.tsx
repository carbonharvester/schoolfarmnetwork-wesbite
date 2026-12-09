import App from './App';
import { BuyersPage, FundersPage, SchoolsPage, AboutPage, ImpactPage } from './pages';
import { normalise } from './shared';
export default function Root({ path }: { path: string }) {
  const route = normalise(path);
  if (route === '/buyers/') return <BuyersPage />;
  if (route === '/funders/') return <FundersPage />;
  if (route === '/schools/') return <SchoolsPage />;
  if (route === '/impact/') return <ImpactPage />;
  if (route === '/about/') return <AboutPage />;
  return <App />;
}
