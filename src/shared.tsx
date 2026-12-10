import type { ReactNode } from 'react';
import { content } from './content';

export type Route = '/' | '/buyers/' | '/funders/' | '/schools/' | '/about/' | '/impact/';
export const routes: Record<Route, { title: string; description: string }> = {
  '/': { title: 'School Farm Network | School land that pays for school lunch', description: "We train parents to grow herbs for export on school land, supply their inputs on credit and buy everything they grow. Their sales pay for their children's lunches." },
  '/buyers/': { title: 'Fresh herb supplier and exporter, Kenya | School Farm Network', description: 'Kenyan grower and exporter of fresh basil, chives, coriander and flat-leaf parsley, packed in Tuala, Kajiado, an hour from Nairobi airport. Request samples or download our specifications.' },
  '/funders/': { title: 'For funders and partners | School Farm Network', description: "A network of school farms where parents' herb sales pay for their children's lunches. See the model, what parents earn and where partners fit." },
  '/schools/': { title: 'For schools | School Farm Network', description: "If your school has land, parents can grow crops on it that pay for their children's lunches. See what a school needs and what it keeps." },
  '/impact/': { title: 'Impact | School Farm Network', description: "What a school farm changes for pupils, for the parents who farm it and for their families, and how we will measure it." },
  '/about/': { title: 'Our story | School Farm Network', description: 'How a free school uniform led to a farm at Oloosirkon Primary School, what that farm taught us, and the team behind School Farm Network.' },
};
export const normalise = (path: string): Route => {
  const p = (path.replace(/index\.html$/, '').replace(/\/+$/, '') || '') + '/';
  return (p in routes ? p : '/') as Route;
};

export function Mark() { return <img className="brand-symbol" src="/sfn-symbol.png" width="64" height="64" alt="" aria-hidden="true" />; }
export const Arrow = ({ direction = 'diagonal' }: { direction?: 'diagonal' | 'down' | 'up' }) => <span className={`action-icon arrow-${direction}`} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M6 6h12v12" /></svg></span>;
export const mailto = (subject: string = content.enquirySubject) => `mailto:${content.email}?subject=${encodeURIComponent(subject)}`;

const links: [Route, string][] = [['/buyers/', 'For buyers'], ['/funders/', 'For funders'], ['/schools/', 'For schools'], ['/impact/', 'Impact'], ['/about/', 'Our story']];
export function Header({ current }: { current: Route }) {
  return <><header className="header"><a href={current === '/' ? '#top' : '/'} className="brand" aria-label="School Farm Network home"><Mark /><span>School Farm<br />Network</span></a><nav aria-label="Main navigation">{links.map(([href, label]) => <a key={href} className="nav-link" href={href} aria-current={current === href ? 'page' : undefined}>{label}</a>)}<a className="pill" href="#contact">Let's talk <Arrow /></a></nav></header><nav className="mobile-nav" aria-label="Pages">{links.map(([href, label]) => <a key={href} href={href} aria-current={current === href ? 'page' : undefined}>{label}</a>)}</nav></>;
}
export function Footer({ heading, children, cta = 'Start a conversation', subject }: { heading: ReactNode; children: ReactNode; cta?: string; subject?: string }) {
  return <footer className="contact" id="contact"><div className="contact-top"><h2>{heading}</h2><div className="contact-copy"><p>{children}</p><a className="pill pill-lime" href={mailto(subject)}>{cta} <Arrow /></a></div></div><nav className="footer-nav" aria-label="Site"><a href="/">Home</a>{links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</nav><div className="footer-wordmark" aria-hidden="true"><span>School Farm</span><span>Network<sup>●</sup></span></div><div className="footer-bottom"><p>School Farm Network · Nairobi and Tuala, Kajiado, Kenya</p><p className="footer-contact"><a href={`mailto:${content.email}`}>{content.email}</a><a href={`https://wa.me/${content.whatsapp.replace(/\D/g, '')}`}>WhatsApp {content.whatsapp}</a>{content.linkedin && <a href={content.linkedin}>LinkedIn</a>}</p><p>© 2026</p></div></footer>;
}
