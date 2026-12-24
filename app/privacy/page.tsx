import type { Metadata } from 'next';
import SiteFooter from '@/components/site-footer';
import SiteHeader from '@/components/site-header';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: `Privacy policy | ${site.name}`,
  description: 'What ravionlab.com collects, why, and how to have it deleted.',
  alternates: { canonical: '/privacy' },
};

export default function Privacy() {
  const mail = <a className="mail" href={`mailto:${site.email}`}>{site.email}</a>;
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="page-top dark" />
        <article className="band linen prose">
          <div className="wrap">
            <h1>Privacy policy</h1>
            <p>Last updated 25 December 2026. This covers the website ravionlab.com, run by Dhrumin Upadhyay as {site.name}.</p>
            <h2>What I collect</h2>
            <p>When you book a call, I receive your name, email and the answers you give. If you email me, I receive that email.</p>
            <h2>Why</h2>
            <p>To reply to you, arrange the call and prepare for it. I don&apos;t sell your details or add you to a mailing list.</p>
            <h2>Where it goes</h2>
            <p>Netlify hosts this site. Like most hosts, it also processes technical data such as IP addresses to run and protect the site. Booking emails and replies also pass through my email provider.</p>
            <p>The booking calendar comes from Cal.com. When you point at or press a booking button, your browser connects to Cal.com, which receives your IP address and may set its own cookies. If you book, Cal.com stores your name, email and answers and adds the call to my calendar.</p>
            <h2>Cookies and tracking</h2>
            <p>This site sets no cookies of its own and uses no analytics or advertising trackers.</p>
            <h2>Seeing or deleting your data</h2>
            <p>Email {mail} and I&apos;ll send you a copy of what I hold, correct it or delete it.</p>
            <h2>Client work</h2>
            <p>Data shared during a project is covered by the written agreement for that project.</p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
