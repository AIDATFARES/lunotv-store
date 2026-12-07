export const faqCategories = [
  {
    id: 'basics',
    title: 'About LunoTV',
    items: [
      { q: 'What is LunoTV?', a: 'LunoTV is an IPTV subscription service. Instead of a cable box or a satellite dish, TV reaches you over your internet connection and plays inside a player app on your Smart TV, streaming stick, phone or computer. One login opens 50,000+ live channels and 200,000+ VOD movies and series. Each device has its own [install guide](/installation/).' },
      { q: 'Is it written LunoTV or Luno TV?', a: 'Both spellings point to us. The brand is written LunoTV, and many people type Luno TV, Luno IPTV or LunoTV IPTV into Google. They all lead to this website.' },
      { q: 'What is included in every plan?', a: 'Every plan gives you the full line-up: 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD streams and an EPG TV guide. The plans differ only in length and in how many screens can play together. Read more on the [channels page](/channels/).' },
      { q: 'Do I need a dish, an antenna or a cable box?', a: 'No. All you need is internet, a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Can I get a free trial?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture on your own TV and connection before you pay.' },
      { q: 'Which countries is LunoTV made for?', a: 'The service is built for homes in the USA, Canada and Europe, and its channel list comes from all over the world. If you live elsewhere, [ask the team](/contact/) first and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan last?', a: 'You can pick 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) shows the full price of every plan and what it costs per month.' },
      { q: 'What counts as a screen?', a: 'A screen is a device that is playing at that moment. Install the app on as many devices as you like. Your plan decides how many of them may stream together.' },
      { q: 'Is a 2-screen plan cheaper than buying two plans?', a: 'Yes, a 2-screen plan costs 10% less than two 1-screen plans of the same length.' },
      { q: 'Can I add a screen or renew later?', a: 'In most cases, yes. [Contact us](/contact/) with your current plan and the team will explain how to add a screen or extend.' },
      { q: 'Will my plan renew by itself?', a: 'No. We keep no card details on this website, so nothing renews automatically. You decide when to renew, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices work with LunoTV?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. See the [devices page](/devices/).' },
      { q: 'Which player app should I use?', a: 'It depends on your device. When you order, the team suggests a player that runs well on your model right now. The [login types article](/support/getting-started/#login-types) explains what each kind of app needs.' },
      { q: 'Can I watch while travelling?', a: 'Yes. The login works on any internet connection, at home or abroad, as long as you stay inside your plan’s screen count.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and logging in',
    items: [
      { q: 'How do I receive my login?', a: 'After your order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address in the WhatsApp chat.' },
      { q: 'Is setup difficult?', a: 'No. You install a player, type in the login and wait for the first load. Every [install guide](/installation/) takes only a few minutes, and the team can walk you through it live.' },
      { q: 'Does LunoTV include a TV guide?', a: 'Yes. The EPG is included and shows in apps that support it, with what is on now and next. Read how it works in the [EPG help article](/support/getting-started/#epg-guide).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and activates your line inside WhatsApp. The website itself never takes payment.' },
      { q: 'What if it does not work for me?', a: 'If a technical problem stops you from watching and our team cannot fix it within 5 days of purchase, you can ask for a refund. Details are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast should my internet be?', a: 'Plan on about 10 Mbps for each Full HD stream and 25 Mbps or more for each 4K stream. A network cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) covers each check in order.' },
      { q: 'One channel will not load. What should I do?', a: 'Try two other channels to rule out your connection, restart the app, then [tell us the channel name](/contact/). More fixes are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'Any time. People answer WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. You do not give card details and you pay nothing. The team sends your test access on WhatsApp.' },
  { q: 'What should I test?', a: 'Check live channels, the TV guide and the picture on your own device and line. Write the channels you care about in the form, and see our [plan-choosing guide](/blog/choose-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial is over?', a: 'Nothing is charged. If you like what you saw, choose a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Choose “MAG portal” in the form and send the MAC address from the label under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'How much is one credit?', a: 'One credit pays for one month of service on one client connection. A 12-month single-screen line takes 12 credits, and a 3-month two-screen line takes 6.' },
  { q: 'Who decides my client prices?', a: 'You do. Charge what your market accepts, and use the [profit calculator](/reseller/#calculator) for a quick margin estimate.' },
  { q: 'How do I get my panel?', a: 'Choose a credit pack and send the request on WhatsApp. When the payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel first?', a: 'Yes. Ask for a demo on WhatsApp and the team shows you how lines are created and renewed.' },
  { q: 'Who supports my customers?', a: 'You are the first contact for your clients. LunoTV supports you, the reseller, on WhatsApp around the clock, and your clients can use the public [install guides](/installation/).' },
];
