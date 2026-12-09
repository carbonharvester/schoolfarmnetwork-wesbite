import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { media } from './media';
import { content } from './content';
import { Mark, Arrow, Header, Footer, type Route } from './shared';
import './style.css';
import './pages.css';

const pilotPhoto = 'https://res.cloudinary.com/dng12bd0a/image/upload/f_auto,q_auto,w_1600/v1790022131/DJI_20260915221906_0297_D_crzzjj.jpg';
const pilotAlt = 'Aerial view of the irrigated onion farm at Oloosirkon Primary School, beside the school grounds and surrounding community.';
type Asset = { src: string; srcSet?: string; alt: string; width?: number; height?: number };
const pilot: Asset = { src: pilotPhoto, alt: pilotAlt, width: 1600, height: 900 };

export const initials = (name: string) => name.split(' ').map(w => w[0]).join('').slice(0, 2);

/* Scroll motion shared by every page. Runs inside a gsap.context, so selectors are scoped. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function commonMotion(gsap: any) {
  gsap.utils.toArray('[data-reveal]').forEach((el: HTMLElement) => gsap.from(el, { y: 56, opacity: 0, duration: 1.05, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
  gsap.utils.toArray('[data-stagger]').forEach((group: HTMLElement) => gsap.from(group.children, { y: 46, opacity: 0, duration: .95, stagger: .09, ease: 'power3.out', scrollTrigger: { trigger: group, start: 'top 86%', once: true } }));
  gsap.utils.toArray('[data-count]').forEach((el: HTMLElement) => { const end = Number(el.dataset.count); const dec = (String(end).split('.')[1] || '').length; const o = { v: 0 }; gsap.to(o, { v: end, duration: 1.7, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true }, onUpdate: () => { el.textContent = o.v.toLocaleString('en-GB', { minimumFractionDigits: dec, maximumFractionDigits: dec }); } }); });
  gsap.utils.toArray('.pg-rule').forEach((el: HTMLElement) => gsap.from(el, { scaleX: 0, duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 92%', once: true } }));
  gsap.utils.toArray('[data-bar]').forEach((el: HTMLElement) => gsap.from(el, { scaleX: 0, duration: 1.5, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
}

function usePageMotion() {
  const scope = useRef<HTMLDivElement>(null);
  useEffect(() => {
    document.documentElement.dataset.motion = 'on';
    let cancelled = false, clean = () => { };
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled || !scope.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia(scope);
      const ctx = gsap.context(() => {
        gsap.from('.pg-line>span', { yPercent: 110, duration: 1.15, stagger: .11, ease: 'power4.out', clearProps: 'all' });
        gsap.from('.pg-hero-fade', { y: 26, opacity: 0, duration: 1, delay: .45, stagger: .1, ease: 'power3.out', clearProps: 'all' });
        gsap.fromTo('.pg-hero-figure', { clipPath: 'inset(14% 10% 14% 10% round 220px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.5, ease: 'power3.inOut' });
        gsap.fromTo('.pg-hero-figure img', { scale: 1.22 }, { scale: 1.08, duration: 1.8, ease: 'power3.out' });
        gsap.to('.pg-hero-figure img', { yPercent: 7, ease: 'none', scrollTrigger: { trigger: '.pg-hero', start: 'top top', end: 'bottom top', scrub: true } });
        commonMotion(gsap);
        const headerHeight = () => document.querySelector('.header')?.getBoundingClientRect().height || 72;
        if (scope.current!.querySelector('.field-stage')) {
          mm.add('(min-width: 1000px) and (min-height: 700px)', () => {
            const field = gsap.timeline({ scrollTrigger: { trigger: '.field-stage', start: 'top 84px', end: () => '+=' + innerHeight * .95, pin: true, scrub: .5, invalidateOnRefresh: true } });
            field.fromTo('.field-image', { clipPath: 'inset(28% 29% 12% 29% round 180px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1, ease: 'none' }, 0).to('.field-title', { y: -100, opacity: 0, duration: .45 }, .12);
          });
          mm.add('(max-width: 999px), (max-height: 699px)', () => {
            const field = gsap.timeline({ scrollTrigger: { trigger: '.field-stage', start: () => `top ${headerHeight()}px`, end: () => '+=' + Math.round(document.documentElement.clientHeight * .7), pin: true, scrub: .35, anticipatePin: 1, invalidateOnRefresh: true } });
            field.fromTo('.field-image', { clipPath: 'inset(30% 12% 12% 12% round 100px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1, ease: 'none' }, 0).to('.field-title', { opacity: 0, y: -65, duration: .45, ease: 'none' }, .12);
          });
        }
        mm.add('(min-width: 768px)', () => {
          gsap.utils.toArray<HTMLElement>('.priority-card').forEach((card, i, all) => { if (i < all.length - 1) gsap.to(card, { scale: .955, filter: 'brightness(.82)', ease: 'none', scrollTrigger: { trigger: all[i + 1], start: 'top 85%', end: 'top 130px', scrub: true } }); });
        });
        gsap.utils.toArray<HTMLElement>('.priority-visual picture').forEach(photo => gsap.fromTo(photo, { scale: 1.16, yPercent: 3 }, { scale: 1, yPercent: 0, ease: 'none', scrollTrigger: { trigger: photo, start: 'top bottom', end: 'bottom 35%', scrub: .4, invalidateOnRefresh: true } }));
        gsap.from('.footer-wordmark span', { yPercent: 105, stagger: .12, ease: 'power3.out', duration: 1.2, scrollTrigger: { trigger: '.footer-wordmark', start: 'top 90%', once: true } });
      }, scope);
      clean = () => { mm.revert(); ctx.revert(); };
      ScrollTrigger.sort(); ScrollTrigger.refresh();
    }).catch(() => { /* Static content stays complete. */ });
    return () => { cancelled = true; clean(); };
  }, []);
  return scope;
}

/* Building blocks */
const Picture = ({ a, sizes = '100vw', eager = false }: { a: Asset; sizes?: string; eager?: boolean }) => <picture>{a.srcSet && <source type="image/webp" srcSet={a.srcSet} sizes={sizes} />}<img src={a.src} alt={a.alt} width={a.width} height={a.height} loading={eager ? undefined : 'lazy'} fetchPriority={eager ? 'high' : undefined} /></picture>;

function Shell({ route, children, footer }: { route: Route; children: ReactNode; footer: ReactNode }) {
  const scope = usePageMotion();
  return <div ref={scope} id="top" className="direction-photo subpage"><a className="skip-link" href="#main">Skip to content</a><Header current={route} /><main id="main" tabIndex={-1}>{children}</main>{footer}</div>;
}
function Hero({ eyebrow, lines, intro, actions, image }: { eyebrow: string; lines: ReactNode[]; intro: string; actions: ReactNode; image: Asset }) {
  return <section className="pg-hero" aria-labelledby="page-heading"><div className="pg-hero-copy"><p className="pg-eyebrow pg-hero-fade">{eyebrow}</p><h1 className="pg-hero-title" id="page-heading">{lines.map((l, i) => <span className="pg-line" key={i}><span>{l}</span></span>)}</h1><p className="pg-hero-intro pg-hero-fade">{intro}</p><div className="pg-actions pg-hero-fade">{actions}</div></div><figure className="pg-hero-figure"><Picture a={image} sizes="(max-width:767px) 100vw, 46vw" eager /></figure></section>;
}
export function Stats({ items }: { items: readonly { value: number; prefix?: string; unit: string; text: string }[] }) {
  return <section className="pg-stats" aria-label="Key figures"><div className="pg-stats-grid" data-stagger>{items.map(s => <div className="pg-stat" key={s.text}><p className="pg-num">{s.prefix}<span data-count={s.value}>{s.value.toLocaleString('en-GB')}</span>{s.unit}</p><p>{s.text}</p></div>)}</div></section>;
}
const Head = ({ id, children, aside }: { id: string; children: ReactNode; aside?: ReactNode }) => <div className="pg-head"><h2 id={id} data-reveal>{children}</h2>{aside && <p data-reveal>{aside}</p>}</div>;
function Rows({ items }: { items: { name: string; meta: string; note: string }[] }) {
  return <ol className="pg-rows" data-stagger>{items.map((r, i) => <li className="pg-row" key={r.name}><span className="pg-row-index">{String(i + 1).padStart(2, '0')}</span><h3>{r.name}</h3><p className="pg-row-meta">{r.meta}</p><p className="pg-row-note">{r.note}</p></li>)}</ol>;
}
function Points({ items }: { items: [string, string][] }) {
  return <div className="pg-points">{items.map(([t, c]) => <article className="pg-point" key={t} data-reveal><div className="pg-rule" /><h3>{t}</h3><p>{c}</p></article>)}</div>;
}
function Stack({ id, heading, cards }: { id: string; heading: ReactNode; cards: { title: ReactNode; text: string; image: Asset }[] }) {
  return <section className="priorities" aria-labelledby={id}><div className="priorities-heading"><h2 id={id}>{heading}</h2></div><div className="priority-stack">{cards.map((c, i) => <article className={`priority-card priority-${i}`} key={i}><div className="priority-copy"><h3>{c.title}</h3><p>{c.text}</p><Mark /></div><div className="priority-visual"><Picture a={c.image} sizes="(max-width:767px) 100vw, 45vw" /></div></article>)}</div></section>;
}
const Stage = ({ id, title, image }: { id: string; title: ReactNode; image: Asset }) => <section className="field" aria-labelledby={id}><div className="field-stage"><h2 className="field-title" id={id}>{title}</h2><figure className="field-image"><Picture a={image} /></figure></div></section>;

type Field = { name: string; label: string; type?: string; wide?: boolean; options?: string[]; rows?: number; autoComplete?: string; required?: boolean; placeholder?: string };
function EnquiryForm({ name, fields, submit, done }: { name: string; fields: Field[]; submit: string; done: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setStatus('sending');
    const data = new URLSearchParams(); new FormData(e.currentTarget).forEach((v, k) => data.append(k, String(v)));
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: data.toString() }).then(r => setStatus(r.ok ? 'sent' : 'error')).catch(() => setStatus('error'));
  };
  if (status === 'sent') return <div className="pg-form pg-form-done" role="status"><h3>Thank you.</h3><p>{done}</p></div>;
  return <form className="pg-form" name={name} method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit}>
    <input type="hidden" name="form-name" value={name} /><p className="pg-hp"><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
    {fields.map(f => <label key={f.name} className={f.wide ? 'pg-field pg-field-wide' : 'pg-field'}><span>{f.label}</span>{f.options ? <select name={f.name} defaultValue="">{<option value="" disabled>Choose one</option>}{f.options.map(o => <option key={o}>{o}</option>)}</select> : f.rows ? <textarea name={f.name} rows={f.rows} required={f.required} /> : <input type={f.type || 'text'} name={f.name} autoComplete={f.autoComplete} required={f.required} placeholder={f.placeholder} />}</label>)}
    <div className="pg-form-foot"><button className="pill pill-lime" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : submit} <Arrow /></button>{status === 'error' && <p role="alert">That didn't send. Please email matthew@schoolfarmnetwork.com.</p>}</div>
  </form>;
}
const FormSection = ({ id, heading, children, form }: { id: string; heading: ReactNode; children: ReactNode; form: ReactNode }) => <section className="pg-enquire" id={id} aria-labelledby={`${id}-heading`}><div className="pg-enquire-copy"><h2 id={`${id}-heading`} data-reveal>{heading}</h2><div data-reveal>{children}</div></div><div data-reveal>{form}</div></section>;

/* Pages */
export function BuyersPage() {
  return <Shell route="/buyers/" footer={<Footer heading={<>Let's plan<br />your first<br /><em>shipment.</em></>} cta="Email us" subject="Herb supply enquiry">Tell us the herbs, the volume and the specification you need. We plant against confirmed demand, so an early conversation shapes what goes in the ground.</Footer>}>
    <Hero eyebrow="For buyers" lines={['Fresh Kenyan', 'herbs, grown to', <em key="e">your spec.</em>]} intro="We grow basil and chives in tunnels and leafy herbs in the open field, an hour from Nairobi's airport. Every kilo you buy helps pay for a child's school lunch." actions={<><a className="pill" href="#samples">Request samples <Arrow direction="down" /></a><a className="text-link pg-link" href="#herbs">See what we grow <Arrow direction="down" /></a></>} image={media.field} />
    <Stats items={[{ value: 32, unit: ' tonnes', text: 'of basil and chives a year already under a letter of intent with a European herb buyer' }, { value: 6, unit: ' herbs', text: 'planted in January 2027, with more on our trial list' }, { value: 1, unit: ' hour', text: 'from our packhouse and cold room to Jomo Kenyatta International Airport' }, { value: 100, unit: ' g', text: 'bunches in 1 kg boxes as standard, or packed to your specification' }]} />
    <section className="pg-section" id="herbs" aria-labelledby="herbs-heading"><Head id="herbs-heading" aside="We plant in January 2027. Samples follow from February, and trial shipments once our GLOBALG.A.P. certificate is issued.">What we <em>grow.</em></Head>
      <Rows items={[{ name: 'Basil', meta: 'Tunnel grown · Year round', note: 'Committed for 2027. Samples available, with new volume as we add tunnels.' }, { name: 'Chives', meta: 'Tunnel grown · Year round', note: 'Committed for 2027. Samples available, with new volume as we add tunnels.' }, { name: 'Coriander', meta: 'Open field · Samples from February', note: 'Sown every two weeks for a steady weekly supply.' }, { name: 'Flat-leaf parsley', meta: 'Open field · Samples from February', note: 'Cut every three to four weeks, all year.' }, { name: 'Mint', meta: 'Open field · Samples from February', note: 'Perennial, cut every four to five weeks.' }, { name: 'Thyme', meta: 'Open field · Samples from April', note: 'Hardy and consistent once established.' }]} />
      <p className="pg-after" data-reveal>Need another herb? Tell us. Rosemary, sage, oregano, dill, tarragon and lovage are on our trial list.</p></section>
    <Stage id="stage-heading" title={<>From school land.<br /><em>To your shelf.</em></>} image={pilot} />
    <section className="pg-section" aria-labelledby="quality-heading"><Head id="quality-heading">How we protect <em>quality.</em></Head>
      <Points items={[['Certification', 'GLOBALG.A.P. certification is under way, with the audit planned before our first commercial harvest. We do not ship until it is issued.'], ['Residues', 'One approved spray list within EU maximum residue levels. Our own trained team does every spray. Accredited lab reports go with your first shipment and on a schedule after.'], ['Water and hygiene', 'Borehole irrigation water, tested for bacteria. Hot-composted manure only, never raw. A field toilet and handwashing station on every farm.'], ['Cold chain', 'Cut at dawn and in the cold room within hours. Graded and packed in our own packhouse.'], ['Traceability', 'Every crate carries its plot number and harvest date, from the field to your pallet. Each block is inspected the day before it is cut.'], ['Terms', 'We sell FOB Nairobi or delivered to your airport, with volumes and prices fixed in a supply agreement.']]} /></section>
    <section className="pg-band" aria-labelledby="story-heading"><h2 id="story-heading" data-reveal>Herbs with a story your customers <em>can check.</em></h2><p data-reveal>Alongside our hub farm, parents grow herbs on school land with our training, inputs and irrigation. Their sales pay for their children's school lunches. Parents' farms open only when a buyer has committed to the crop, so your order decides how many families join.</p></section>
    <FormSection id="samples" heading={<>Request<br />samples or<br /><em>a trial.</em></>} form={<EnquiryForm name="buyer-samples" submit="Send request" done="We'll reply within two working days." fields={[{ name: 'name', label: 'Your name', autoComplete: 'name', required: true }, { name: 'company', label: 'Company', autoComplete: 'organization', required: true }, { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true }, { name: 'country', label: 'Country', autoComplete: 'country-name' }, { name: 'herbs', label: 'Herbs you are interested in', wide: true, placeholder: 'Coriander, parsley, mint' }, { name: 'message', label: 'Weekly volume and anything else we should know', wide: true, rows: 4 }]} />}><p>Tell us which herbs you want to see and the weekly volume you have in mind. We reply within two working days.</p></FormSection>
  </Shell>;
}

export function FundersPage() {
  return <Shell route="/funders/" footer={<Footer heading={<>Read the plan<br />in <em>two pages.</em></>} cta="Ask for the summary" subject="Summary note request">Our summary note covers the farms, the buyers, what parents earn and what the investment pays for. A full concept note is available on request.</Footer>}>
    <Hero eyebrow="For funders and partners" lines={['Farm sales pay', 'for school lunch,', <em key="e">year after year.</em>]} intro="Kenya feeds 2.65 million learners against a goal of 10 million by 2030. Donations alone won't close that gap. We are building a network of school farms where parents' herb sales pay for their children's lunches." actions={<><a className="pill" href="#contact">Ask for the summary <Arrow direction="down" /></a><a className="text-link pg-link" href="#fit">See where you fit <Arrow direction="down" /></a></>} image={media.priorities[0]} />
    <Stats items={[{ value: 32, unit: ' tonnes', text: 'of basil and chives a year under a signed letter of intent with a European herb buyer' }, { value: 30, unit: '+ schools', text: 'visited and scored across Kajiado and Murang\'a, with three chosen to start' }, { value: 2, unit: ' counties', text: 'whose governments are on board' }, { value: 23, unit: ' women', text: 'paid to farm our first school farm, which the school still runs' }]} />
    <Stack id="model-heading" heading={<>The model,<br /><em>in three parts.</em></>} cards={[{ title: <>What a small farmer can't get alone</>, text: 'Training to export standard, drip irrigation, seedlings, compost and fertiliser on credit, a spray team, collection, a packhouse and a buyer.', image: media.priorities[1] }, { title: <>Credit that comes back</>, text: 'Parents repay their drip kit and inputs from their crop. We buy the whole harvest, so repayments are deducted before we pay each parent by M-Pesa.', image: media.field }, { title: <>Farms that pay their own way</>, text: "Money goes in once to set up a farm. From its second year the farm's sales cover its running costs, and repayments go on to the next farm.", image: pilot }]} />
    <section className="pg-section pg-earn" aria-labelledby="earn-heading"><Head id="earn-heading" aside="A parent farms a 500 m² plot of school land, part-time. These are the amounts they keep in a year after water, their children's lunch fees and repaying their drip kit and inputs.">What a parent <em>earns.</em></Head>
      <div className="pg-bars"><div className="pg-bar-row" data-reveal><p>Maize and beans on the same plot</p><div className="pg-bar-track"><i className="pg-bar pg-bar-small" data-bar /></div><p className="pg-bar-value">About KES 6,000</p></div><div className="pg-bar-row" data-reveal><p>Herbs for export with School Farm Network</p><div className="pg-bar-track"><i className="pg-bar" data-bar /></div><p className="pg-bar-value">KES 69,000 to 138,000</p></div></div>
      <p className="pg-after" data-reveal>From our month-by-month model, with parents reaching 80% of an experienced export farm's yield. It is disposable income most of these families have never had.</p></section>
    <Stage id="stage-heading" title={<>A meal every<br /><em>school day.</em></>} image={media.hero} />
    <section className="pg-section" id="fit" aria-labelledby="fit-heading"><Head id="fit-heading">Where you <em>fit.</em></Head>
      <Points items={[['Funders and investors', "One investment sets up parents' farms, lends parents their drip kits and inputs, and pays the first year's team. An independent research partner checks the results against pass marks agreed at the start."], ['Lenders', 'Finance drip irrigation and inputs for parents, with our purchase contract as security and repayments deducted from sales before parents are paid.'], ['Irrigation and input suppliers', 'Supply pumps, drip, seed, fertiliser or crop protection to the first farms. Every school that joins afterwards becomes a customer on the same terms.'], ['School meal funders', "Cover lunches for pupils whose parents don't farm, so a whole school eats from the first harvest."], ['Water partners', 'Boreholes and water treatment at schools in dry areas. Water is the largest cost a parent pays where it has to be bought.'], ['County governments', 'Sign a memorandum with us and the Ministry of Education once school boards approve. The land stays public school land.']]} /></section>
    <section className="pg-band" aria-labelledby="place-heading"><h2 id="place-heading" data-reveal>What is already <em>in place.</em></h2><p data-reveal>A signed buyer for basil and chives. A hub farm in Kajiado with tunnels, a packhouse and a cold room, planting in January 2027. Two county governments on board. And a first school farm, paid for with our own money, that the school still runs.</p></section>
  </Shell>;
}

export function SchoolsPage() {
  return <Shell route="/schools/" footer={<Footer heading={<>Your land.<br />Their <em>lunch.</em></>} cta="Email us" subject="School enquiry">Head teachers, board members and county education officers are all welcome to write. We'd like to see your school's land.</Footer>}>
    <Hero eyebrow="For schools" lines={['Your school\'s land', 'can pay for your', <em key="e">pupils' lunch.</em>]} intro="If your school has land that sits unused, or land parents farm for maize and beans, we can help parents grow crops that earn far more. Their sales pay for their children's lunches, and the land stays public school land." actions={<><a className="pill" href="#enquire">Tell us about your school <Arrow direction="down" /></a><a className="text-link pg-link" href="#needs">What a school needs <Arrow direction="down" /></a></>} image={media.priorities[2]} />
    <section className="pg-section" id="needs" aria-labelledby="needs-heading"><Head id="needs-heading">What a school <em>needs.</em></Head>
      <Rows items={[{ name: 'Land', meta: 'One hectare or more', note: 'In one block, unused or farmed by parents, with no dispute over its boundary.' }, { name: 'Water', meta: 'Borehole, piped or river', note: 'Enough for the farm through the dry season without taking what the school needs.' }, { name: 'Board approval', meta: 'A minuted meeting', note: 'The Board of Management approves the farm before anything else happens.' }, { name: 'Parents', meta: 'No experience needed', note: 'Each parent who wants to farm takes a 500 m² plot.' }]} /></section>
    <Stack id="keeps-heading" heading={<>What the school<br /><em>keeps.</em></>} cards={[{ title: <>Lunch, every school day</>, text: "Farming parents' lunch fees are paid from their sales. Lunch stops depending on donations.", image: media.priorities[0] }, { title: <>The land, the fence, the toilet</>, text: 'The land stays public school land. We fence the farm and build a field toilet and handwashing station, and they stay with the school.', image: pilot }, { title: <>Payment for the land</>, text: 'The school is paid for its land each year, or parents keep paying the rent they pay today.', image: media.field }]} />
    <section className="pg-section" aria-labelledby="steps-heading"><Head id="steps-heading" aside="New farms open as buyers commit to the crop, so we keep a list of schools that are ready.">From first visit to <em>first lunch.</em></Head>
      <Rows items={[{ name: 'We visit', meta: 'Step one', note: 'We walk the land with you and score it on size, water, access, fencing and current use, the same way at every school.' }, { name: 'The board decides', meta: 'Step two', note: 'Your board approves the farm. We then sign a memorandum with the county and the Ministry of Education.' }, { name: 'The community joins', meta: 'Step three', note: 'A steering committee forms before any work starts and meets every month. Plots are allocated by a published rule.' }, { name: 'Parents train and plant', meta: 'Step four', note: 'Parents learn on a shared training plot with our field officer, then plant their own plots on drip irrigation.' }, { name: 'First harvest, first lunch', meta: 'Step five', note: "The first harvest comes about three months after planting. Lunch payments start with the parents' first sales." }]} /></section>
    <Stage id="stage-heading" title={<>School days.<br /><em>Full of possibility.</em></>} image={media.school} />
    <section className="pg-band" aria-labelledby="safe-heading"><h2 id="safe-heading" data-reveal>Pupils stay <em>safe.</em></h2><p data-reveal>The farm is fenced with its own gate, kept locked. Spraying happens only outside school hours, and never near classrooms or water points. Only our trained team sprays. Pupils never handle the export crop. They learn on the school's own 4-K plot.</p></section>
    <FormSection id="enquire" heading={<>Tell us<br />about your<br /><em>school.</em></>} form={<EnquiryForm name="school-enquiry" submit="Send" done="We'll be in touch to arrange a visit." fields={[{ name: 'school', label: 'School name', required: true }, { name: 'county', label: 'County and sub-county', required: true }, { name: 'name', label: 'Your name and role', autoComplete: 'name', required: true }, { name: 'contact', label: 'Phone or email', required: true }, { name: 'land', label: 'Free land, in acres or hectares' }, { name: 'water', label: 'Water source', options: ['Borehole', 'Piped supply', 'River', 'None yet'] }, { name: 'use', label: 'How is the land used today?', wide: true, rows: 3 }]} />}><p>We are working in Kajiado and Murang'a first. Send us a few details and we'll arrange to visit.</p></FormSection>
  </Shell>;
}

export function AboutPage() {
  return <Shell route="/about/" footer={<Footer heading={<>Let's grow<br />something<br /><em>that lasts.</em></>}>{content.contact}</Footer>}>
    <Hero eyebrow="About" lines={['Lunch should', 'not depend', <em key="e">on donations.</em>]} intro="We started with one farm on unused land at a primary school in Kajiado. It worked, and it showed us what to change. School Farm Network is what we built from it." actions={<><a className="pill" href="#first-farm">Our first farm <Arrow direction="down" /></a><a className="text-link pg-link" href="#team">Who's behind it <Arrow direction="down" /></a></>} image={media.school} />
    <Stack id="changes-heading" heading={<>What<br /><em>changes.</em></>} cards={content.priorities.map((item, i) => ({ title: <>{item.title}</>, text: item.text, image: media.priorities[i] }))} />
    <section className="first-farm" id="first-farm" aria-labelledby="first-farm-heading"><div className="first-farm-visual"><h2 id="first-farm-heading">Our <em>first farm.</em></h2><img src={pilotPhoto} width="1600" height="900" loading="lazy" alt={pilotAlt} /></div><div className="first-farm-copy"><p>{content.firstFarm}</p><p>{content.lessons}</p></div></section>
    <section className="team" id="team" aria-labelledby="team-heading"><h2 id="team-heading">Who's <em>behind it.</em></h2><div className="team-groups"><div className="team-group"><p className="team-label">Team</p><div className="people">{content.team.map(p => <article className="person" key={p.key}>{media.team[p.key] ? <img className="person-photo" src={media.team[p.key]} width="480" height="480" loading="lazy" alt={`Portrait of ${p.name}`} /> : <div className="person-photo person-initials" aria-hidden="true">{initials(p.name)}</div>}<h3>{p.name}</h3><p className="person-role">{p.role}</p><p>{p.bio}</p></article>)}</div></div><div className="team-group"><p className="team-label">Advisors</p><div className="people">{content.advisors.map(p => <article className="person" key={p.key}><img className="person-photo" src={media.team[p.key]} width="480" height="480" loading="lazy" alt={`Portrait of ${p.name}`} /><h3>{p.name}</h3><p className="person-role">{p.role}</p><p>{p.bio}</p></article>)}</div></div></div></section>
  </Shell>;
}

export function ImpactPage() {
  return <Shell route="/impact/" footer={<Footer heading={<>Help us<br />prove <em>it works.</em></>} cta="Ask for the summary" subject="Impact enquiry">We are looking for funders and partners for the first parents' farms. Our two-page summary sets out the plan, the costs and how the results will be checked.</Footer>}>
    <Hero eyebrow="Impact" lines={['Children', 'who eat.', <em key="e">Parents who earn.</em>]} intro="A school farm changes two things at once. Children eat a proper lunch every school day, and the parents who farm the land earn far more than they ever have from maize and beans." actions={<><a className="pill" href="#children">For children <Arrow direction="down" /></a><a className="text-link pg-link" href="#parents">For parents and families <Arrow direction="down" /></a></>} image={media.priorities[2]} />
    <Stats items={[{ value: 2.65, unit: ' million', text: 'Kenyan learners get a school lunch today, against a national goal of 10 million by 2030' }, { value: 1, unit: ' in 3', text: "of the energy a child needs in a day comes from the standard school ration, which has no vegetables or fruit" }, { value: 25, prefix: 'Under ', unit: '%', text: "of a child's iron and zinc needs are met by a school meal of maize and beans" }, { value: 6000, prefix: 'KES ', unit: '', text: 'is about what a parent earns in a year from maize and beans on a 500 m² plot' }]} />
    <section className="pg-section" id="children" aria-labelledby="children-heading"><Head id="children-heading" aside="Many children miss lunch because their parents cannot afford the fee. A school farm pays that fee from what the land earns.">What changes for <em>children.</em></Head>
      <Rows items={[{ name: 'Lunch every school day', meta: 'Paid from sales', note: "Farming parents' lunch fees are paid from what they sell, so their children eat whether or not there is cash at home that week." }, { name: 'A better plate', meta: 'Greens and fruit', note: 'We plan lunches with leafy greens, onion, tomato and fruit beside the cereal and pulses, so the meal covers four food groups.' }, { name: 'More days in class', meta: 'Attendance', note: 'A child who is fed at school has a reason to come and the energy to stay for afternoon lessons. We will count attendance and enrolment every term.' }, { name: 'Learning to farm', meta: 'The 4-K plot', note: "Every school has its own 4-K plot beside a working farm, where pupils and teachers practise the agriculture they study." }, { name: 'A school that keeps more', meta: 'Land, fence, toilet', note: 'The land stays public school land. The fence, field toilet and handwashing station stay with the school.' }]} /></section>
    <Stage id="impact-stage-heading" title={<>School days.<br /><em>Full of possibility.</em></>} image={media.school} />
    <section className="pg-section pg-earn" id="parents" aria-labelledby="parents-heading"><Head id="parents-heading" aside="A parent farms a 500 m² plot of school land, part-time. These are the amounts they keep in a year after water, their children's lunch fees and repaying their drip kit and inputs.">What changes for <em>parents.</em></Head>
      <div className="pg-bars"><div className="pg-bar-row" data-reveal><p>Maize and beans on the same plot</p><div className="pg-bar-track"><i className="pg-bar pg-bar-small" data-bar /></div><p className="pg-bar-value">About KES 6,000</p></div><div className="pg-bar-row" data-reveal><p>Herbs for export with School Farm Network</p><div className="pg-bar-track"><i className="pg-bar" data-bar /></div><p className="pg-bar-value">KES 69,000 to 138,000</p></div></div>
      <p className="pg-after" data-reveal>From our month-by-month model, with parents reaching 80% of an experienced export farm's yield.</p></section>
    <section className="pg-section" aria-labelledby="families-heading"><Head id="families-heading">What that means <em>at home.</em></Head>
      <Points items={[['Money most families have never had', 'It is income left after every farm cost is paid. Parents decide how to use it, whether that is school fees for older children, food, a health bill or livestock.'], ['Nothing to pay up front', 'Drip irrigation, seedlings, compost and fertiliser come on credit and are repaid from the crop. A parent needs no savings to start.'], ['A buyer before planting', 'We agree a buyer before any parent plants and we buy everything they grow, so no family is left with a crop it cannot sell.'], ['Paid straight to the parent', "Each parent is paid by M-Pesa for what their own plot sold. The money reaches the person who did the work."], ['Skills that last', 'Parents learn to grow to export standard on a shared training plot with a field officer. Those skills stay with them on any land they farm.'], ['Safer farming', 'Our trained team does every spray, so no parent handles chemicals or carries them home.']]} /></section>
    <section className="pg-section" aria-labelledby="measure-heading"><Head id="measure-heading" aside="These are the results we expect. The first parents' farms are the test, and an independent research partner will check the results against pass marks agreed at the start.">What we will <em>measure.</em></Head>
      <Rows items={[{ name: 'Lunches', meta: 'Every school day', note: 'How many pupils ate lunch, and how many of those lunches were paid from farm sales.' }, { name: 'Attendance', meta: 'Every term', note: "Attendance and enrolment at each school, from the school's own registers." }, { name: 'Parents\' income', meta: 'Every harvest', note: 'What each parent sold, what they repaid and what they kept, in Kenyan shillings.' }, { name: 'Repayment', meta: 'Every harvest', note: 'Whether drip kits and inputs are repaid on time, so the money can set up the next farm.' }, { name: 'Farms paying their way', meta: 'Year two', note: "Whether each farm's sales cover its running costs from its second year." }]} /></section>
    <section className="pg-band" aria-labelledby="scale-heading"><h2 id="scale-heading" data-reveal>When the pilot <em>works.</em></h2><p data-reveal>Each farm pays its own running costs from its second year, and parents' repayments set up the next farm. Every school that joins means more children fed and more parents earning, without a new appeal for donations each year.</p></section>
  </Shell>;
}
