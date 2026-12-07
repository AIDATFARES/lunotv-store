/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'LunoTV | Getting Started: Order, Login Types & EPG',
    metaDescription: 'LunoTV getting started: the best IPTV subscription explained step by step, from your order and Xtream or M3U login to the EPG guide and 50,000+ channels.',
    intro: 'Everything you need on day one, from choosing a plan to playing your first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How ordering works',
        body: [
          'Pick your screens and months on the [pricing page](/pricing/) or fill in the [order form](/order/). Both open WhatsApp with your choice already written, so all you do is press send.',
          'A team member replies in the chat, confirms the price and the way to pay, then switches your line on. The website itself never charges you.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U and MAG portal',
        body: [
          'You get one of three login types. **Xtream Codes** is a server address with a username and password. An **M3U link** is a playlist address that most players accept. A **MAG portal** is a web address typed into a MAG box.',
          'Xtream Codes is usually the smoothest choice, because the app pulls in channel groups, the TV guide and the VOD library in one go. An M3U link is the easy fallback for desktop players such as VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'How the EPG TV guide works',
        body: [
          'EPG stands for electronic programme guide. It is the grid that shows what is on now and next on each channel. LunoTV includes it, and it appears in every app that can read guide data.',
          'The guide may take a few minutes to fill after your first sign-in. If it stays empty, use the refresh option in the player settings, or see the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'LunoTV plays in third-party player apps. Which one is best depends on your device, so the team names one that runs well on your model today.',
          'Install it, then follow the [guide for your device](/installation/). You may put the player on several devices; your plan sets how many stream at once.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Type the login exactly as it was sent. It is case-sensitive, and a space at the end causes an error. The first sync downloads the channel list and the guide, which can take a minute or two.',
          'When it finishes, add the channels you watch most to your favourites so they appear at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and a few channels to test. It opens WhatsApp with your answers ready.',
          'The team sends the trial login in the chat. It costs nothing, and you only choose a plan if you are happy. Our [plan guide](/blog/choose-iptv-plan/) lists what is worth checking.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'LunoTV | IPTV Troubleshooting: Buffering & Login Fixes',
    metaDescription: 'LunoTV troubleshooting: quick fixes for buffering, a rejected login, an empty TV guide, one dead channel or a crashing app, with 24/7 support.',
    intro: 'Quick fixes for the problems we hear about most. If none of them work, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels freeze or buffer',
        body: [
          'Restart the device and the router, then try a network cable instead of Wi-Fi. Pause big downloads, game updates and other streams in the house.',
          'Also check that you are inside the screen count of your plan, because a phone or a second TV left playing still counts. The [buffering guide](/blog/fix-iptv-buffering/) walks through every check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app rejects my login',
        body: [
          'Retype the details by hand. Watch for capital letters, the number 0 against the letter O, and a missing “http://” or port number in the server address.',
          'If the error stays, send the [team](/contact/) a photo of the screen. We can check your line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide is empty',
        body: [
          'Guide data often arrives a few minutes after the first sign-in. Open the player settings, find “Refresh EPG” or “Update guide” and run it once.',
          'Some apps only load the guide with an Xtream Codes login. If you use an M3U link, ask us whether switching login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Only one channel fails',
        body: [
          'Open two or three other channels. If they play, the problem is that one channel, so send us its exact name and group.',
          'If nothing plays, restart the app and router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free up storage. On a Firestick, a full stick is the usual cause.',
          'If it still closes, reinstall the player or ask the team for another app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'LunoTV | Billing Help: Renewals, Extra Screens & Refunds',
    metaDescription: 'LunoTV billing help for the best IPTV subscription value: renewals, extra screens and the 5-day refund window. Plans from $35 with no automatic renewal.',
    intro: 'Renewals, upgrades, refunds and keeping your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Plans never renew on their own, because this website keeps no card details. Message the team before your plan ends and pick the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'If you need one more screen, send your current plan to the [team](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refund requests',
        body: [
          'If a technical fault blocks playback and support cannot resolve it within 5 days of purchase, you may request a refund. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is for your own household. Do not post it online or hand it out: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
