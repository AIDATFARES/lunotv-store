import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'LunoTV | About Us: The IPTV Team Behind Luno TV';
const description =
  'LunoTV, also written Luno TV or Luno IPTV: who we are and how the IPTV service works, with 50,000+ channels, 200,000+ VOD titles and 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true });

const values = [
  { icon: 'doc', title: 'Open information', text: 'Prices, install guides and [policies](/terms-of-service/) are all public, so you can decide with the facts in front of you.' },
  { icon: 'devices', title: 'Your own hardware', text: 'LunoTV runs on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [install guide](/installation/) covers one device only, so you read just the steps that apply to you.' },
  { icon: 'chat', title: 'Answers from people', text: 'Your message reaches a team member who looks at your real setup. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About LunoTV"
        lead="LunoTV (you may also see it written Luno TV or Luno IPTV) is a [4K IPTV service](/features/) for people who want live TV, sport and movies on their own schedule, with no cable contract, no dish and no technical background needed."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/hero-friends-match.webp" alt="Friends cheering a match together in a living room, the kind of evening LunoTV IPTV is made for" width={2560} height={1440} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What we do</h2>
            <p>
              We deliver live channels and an on-demand library over your home internet, in up to 4K. You install a player on a <Link href="/devices/">device you already own</Link>, enter the login we send, and the whole line-up shows up sorted by type and country.
            </p>
            <h2>Why LunoTV exists</h2>
            <p>
              Most homes no longer watch on a single screen. The game is on in the lounge, someone follows a series on a tablet and the news plays on a phone. LunoTV is shaped around that: <Link href="/pricing/">plans you can read in one glance</Link>, a <Link href="/free-trial/">free trial</Link> before you commit and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="LunoTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four rules we follow" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for the USA, Canada and Europe</h2>
          <p>
            LunoTV serves viewers in the USA, Canada and Europe. The line-up has national and local channels from those regions plus packages from the rest of the world. Looking for something specific? Read the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>A panel for resellers</h2>
          <p>
            Independent sellers can offer LunoTV to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs priced as they like.
          </p>
          <h2>Respect for rights holders</h2>
          <p>
            We publish a <Link href="/dmca/">copyright policy</Link> and act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Want to talk to the LunoTV team?" text="Message us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
