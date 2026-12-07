/** Marketing content blocks. Every claim in this file must stay accurate for LunoTV. */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, league after league', text: 'Domestic leagues, European cup nights and international weeks. Kick-off times show up in the guide before the match starts.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NHL, NBA, MLB and NFL', text: 'Sports networks plus single-game channels, so one fixture is easy to spot on a night with a dozen games.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing and fight nights', text: 'Grand prix weekends, boxing cards and MMA events sit in their own groups and are easy to find when they air.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A big movie library', text: 'New releases, old favourites and genre shelves inside a 200,000+ title VOD library, each with a poster and a short plot summary.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Whole series, season by season', text: 'Pick a show, pick a season, press play. Start from episode one or continue where you stopped last night.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A separate 4K shelf', text: 'Ultra HD channels and titles are grouped together, with Full HD copies close by for slower connections or older TVs.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News all day, near and far', text: 'National and international news channels that run around the clock, from the morning bulletin to breaking coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Major networks and their regional stations, listed city by city with the current show and the next one.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentary, food and music', text: 'Travel, cooking, nature, reality and music channels for the evenings without a big match on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Kids’ channels', text: 'Cartoon and children’s channels are grouped on their own, and most player apps let you hide the adult groups.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family movie night', text: 'Animated features and family-friendly films in the on-demand library for a Sunday afternoon on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'TV from home, wherever home is', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy for households that watch in two languages.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Prefer to test first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Message us on WhatsApp', text: 'The button opens a ready-written message. Once payment is agreed, your [Xtream, M3U or MAG login](/support/getting-started/) arrives in the same chat.', href: '/order/', cta: 'Use the order form' },
  { n: 3, title: 'Install and watch', text: 'Follow the [guide for your device](/installation/), enter the login and the channel list loads. If you get stuck, the team is online.', href: '/installation/', cta: 'Open the guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots (D:/iptv img/tv): app title bar cropped, upscaled
 * to 1920px wide and served without re-compression. Captions describe only
 * what is visible; the channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: '4K movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'ln-netflix-4k-series': [1920, 952], 'ln-anime-library': [1920, 951], 'ln-disney-series': [1920, 951],
  'ln-college-football-live': [1920, 951], 'ln-nba-summer-league': [1920, 946], 'ln-mlb-at-bat': [1920, 946],
  'ln-general-news-hour': [1920, 947], 'ln-world-news-live': [1920, 950], 'ln-sports-studio-talk': [1920, 946],
  'ln-f1-paddock': [1920, 946], 'ln-ucl-replay-night': [1920, 952], 'ln-ucl-replay-day': [1920, 950],
  'ln-hbo-drama': [1920, 918], 'ln-abc-morning-show': [1920, 980], 'ln-cbs-saturday-feature': [1920, 971],
  'ln-tsn-hockey': [1920, 968],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'hockey', cat: 'sport', tag: 'Hockey', image: S('ln-tsn-hockey'), title: 'Live hockey with the schedule below', text: 'An NHL game playing in the window, a sports channel list on the side and the evening programme strip underneath.' },
  { id: 'series-4k', cat: 'vod', tag: '4K series', image: S('ln-netflix-4k-series'), title: 'An Ultra HD series shelf', text: 'Poster tiles with year and rating for a 4K series category, beside a long column of other series groups.' },
  { id: 'morning', cat: 'live', tag: 'Networks', image: S('ln-abc-morning-show'), title: 'Local stations of a big network', text: 'Regional stations listed by city, a morning show on air and the timeline guide showing what comes next.' },
  { id: 'gridiron', cat: 'sport', tag: 'Football', image: S('ln-college-football-live'), title: 'College football on a Saturday', text: 'A live game on a sports network while the rest of the group lists other matchups and their start times.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('ln-anime-library'), title: 'An anime library in poster form', text: 'Long-running series and new seasons side by side, each tile carrying a rating and a release year.' },
  { id: 'replay-night', cat: 'sport', tag: 'Soccer', image: S('ln-ucl-replay-night'), title: 'European club football replay', text: 'A replay channel with the match clock and the score sitting in the corner of the picture.' },
  { id: 'drama', cat: 'live', tag: 'Premium', image: S('ln-hbo-drama'), title: 'A premium drama channel', text: 'A period drama in the preview window with the other channels of that premium group listed next to it.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('ln-mlb-at-bat'), title: 'Every ball game on its own channel', text: 'Baseball channels named by teams and first pitch, with a batter at the plate in the live window.' },
  { id: 'family-series', cat: 'vod', tag: 'Family', image: S('ln-disney-series'), title: 'Animated and family series', text: 'A family category sorted by the date titles were added, with cartoon and live-action artwork across the grid.' },
  { id: 'paddock', cat: 'sport', tag: 'Motorsport', image: S('ln-f1-paddock'), title: 'Race weekend from the paddock', text: 'A motorsport group with channels in several languages, showing a paddock interview before the race.' },
  { id: 'bulletin', cat: 'live', tag: 'News', image: S('ln-general-news-hour'), title: 'General channels at news time', text: 'A group of general-entertainment channels, each showing its current programme, with an evening bulletin playing.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('ln-nba-summer-league'), title: 'Basketball, one game per channel', text: 'Separate channels for each game, with the player showing the closing moments of a summer-league match.' },
  { id: 'world-news', cat: 'live', tag: 'World news', image: S('ln-world-news-live'), title: 'Round-the-clock world news', text: 'A news category where every channel lists its current show next to the live picture.' },
  { id: 'replay-day', cat: 'sport', tag: 'Soccer', image: S('ln-ucl-replay-day'), title: 'A full match, replayed in the afternoon', text: 'Another club-football replay channel, this time mid-match with the scoreline across the top.' },
  { id: 'feature', cat: 'live', tag: 'Local TV', image: S('ln-cbs-saturday-feature'), title: 'A weekend feature on a local channel', text: 'A regional station airing a Saturday story from a country store, with the following shows lined up in the guide.' },
  { id: 'studio', cat: 'sport', tag: 'Sports TV', image: S('ln-sports-studio-talk'), title: 'A numbered sports package', text: 'Premium sports channels listed one by one, with a studio analysis show running in the player.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Picture up to 4K', text: 'Many channels and titles stream in 4K Ultra HD and the rest in Full HD. The final result also depends on your device and [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A proper TV guide', text: 'The [EPG guide](/support/getting-started/#epg-guide) loads in supported apps, so you can read tonight’s schedule instead of flicking through channels.' },
  { icon: 'devices', title: 'Works on your current gear', text: 'Put a player app on a [device you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three ways to log in', text: 'Xtream Codes, an M3U link or a MAG portal. The [login types help article](/support/getting-started/#login-types) says which fits which app.' },
  { icon: 'grid', title: 'Tidy channel groups', text: 'Sport, news, movies, kids and world TV are sorted by type and country, so the [channel line-up](/channels/) stays easy to browse.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Install the app on as many devices as you like. The [screen count of your plan](/pricing/) is how many play at the same moment.' },
  { icon: 'chat', title: 'People on WhatsApp', text: 'Message the [support team](/support/) at any hour. A real person looks at your setup and answers with a fix.' },
  { icon: 'gift', title: 'Try before you buy', text: 'Request a [free trial](/free-trial/) and see how the picture holds up on your own TV and internet first.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial first', text: 'A [free trial](/free-trial/) lets you test LunoTV on your own screen before paying anything.' },
  { icon: 'plans', title: 'Clear prices', text: '[Each plan](/pricing/) shows its length, its screens and its monthly cost. No contract, no surprise add-ons.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers the first 5 days.' },
  { icon: 'globe', title: 'Built for 3 regions', text: 'Made for viewers in the USA, Canada and Europe, with channels collected from every part of the world.' },
];
