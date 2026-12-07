import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'LunoTV Features: 4K, EPG, 50,000+ Channels & 3 Screens';
const description =
  'LunoTV features of the best IPTV subscription: 50,000+ channels, 200,000+ VOD, 4K & Full HD, EPG, Xtream, M3U and MAG logins, 24/7 WhatsApp support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV with a guide you can actually read',
    text: 'Channels are grouped by type and country, each with its logo and the programme on air. Jump between sport, news and entertainment with the remote, and pin your favourites to the top.',
    points: ['50,000+ live channels', 'Now and next in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/ln-abc-morning-show.webp',
    alt: 'LunoTV player with local network stations listed by city, a morning show playing and the guide timeline below',
    w: 1920,
    h: 980,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles for when live TV can wait',
    text: 'Movies and series have their own sections with posters and ratings. Episodes are ordered by season, and most players resume at the minute you stopped.',
    points: ['Movies and complete series', 'Posters, ratings and plot summaries', 'Resume where you left off in most apps'],
    image: '/images/player/ln-netflix-4k-series.webp',
    alt: 'LunoTV 4K series category with rows of posters showing year and rating',
    w: 1920,
    h: 952,
  },
  {
    eyebrow: 'Live sport',
    title: 'Game night, every night',
    text: 'Basketball, hockey, baseball, football and motorsport each have groups of their own, and many games get a channel to themselves, so you can find the one you want fast.',
    points: ['Sports networks and single-game channels', 'Start times listed in the guide', 'Up to 3 screens, so two people can watch different games'],
    image: '/images/player/ln-nba-summer-league.webp',
    alt: 'LunoTV player showing a basketball game on its own channel next to the sports channel list',
    w: 1920,
    h: 946,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What LunoTV gives you"
        lead="One LunoTV subscription combines live TV, an on-demand library, a TV guide and a choice of login types. This page explains what each one means in daily use, so you know what is included before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight features in every LunoTV plan" id="all-features-title">
            All of them come with every [plan](/pricing/), whatever its length or number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to sign in" id="login-title">
            We send whichever login suits your device. The [login types help article](/support/getting-started/#login-types) goes through all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads the groups, the EPG and the VOD library together, which is why most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that nearly every player understands, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Built for MAG set-top boxes and linked to the MAC address of the box. The <Link href="/installation/mag/">MAG guide</Link> shows where to type it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Test every feature on your own TV"
        text="Request a [free trial](/free-trial/) or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
