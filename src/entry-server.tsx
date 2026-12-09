import { renderToString } from 'react-dom/server';
import Root from './Root';
export { routes } from './shared';
export function render(path = '/') { return renderToString(<Root path={path} />); }
