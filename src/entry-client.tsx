import { hydrateRoot, createRoot } from 'react-dom/client';
import Root from './Root';
const root = document.getElementById('root')!;
const app = <Root path={location.pathname} />;
if (root.querySelector('main')) hydrateRoot(root, app); else createRoot(root).render(app);
