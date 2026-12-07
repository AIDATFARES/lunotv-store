import { devices } from './devices';

/**
 * Install guides, one per supported device.
 * The steps stay app-neutral: the LunoTV team tells each customer which login
 * type applies (Xtream Codes, M3U playlist or MAG portal) and which player
 * currently runs best on their hardware.
 */

const loginStep = {
  title: 'Enter your LunoTV login',
  body: 'Use the [login type](/support/getting-started/#login-types) we sent you: Xtream Codes (server address, username, password) or an M3U link. Type each value slowly. Logins are case-sensitive, and one extra space after the password is the most common reason for a “login failed” message.',
};

const firstLoadStep = {
  title: 'Let the first sync finish, then add favourites',
  body: 'The first sign-in downloads the channel list and the TV guide, which can take a minute or two. When it ends, open a group, start a channel and mark the ones you watch most as favourites.',
};

const sharedRequirements = [
  'An active LunoTV plan or free trial, plus the login the team sent on WhatsApp',
  'A steady internet connection (on a TV, a network cable beats Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app says my login is wrong',
    a: 'Type the details instead of pasting them. Look for capital letters, a zero mistaken for the letter O, and make sure the server address starts with “http://” and ends with its port. Still no luck? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels stutter or pause',
    a: 'Restart the device and the router, use a cable if you can and stop big downloads on the same network. Also check that you are within the screen count of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) lists every step.',
  },
  {
    q: 'The TV guide shows nothing',
    a: 'Guide data may arrive a few minutes after the first sign-in. If it stays empty, look for “Refresh EPG” or “Update guide” in the app settings, or read the [troubleshooting page](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick turns almost any TV with an HDMI port into a LunoTV screen. You fetch one player from the Amazon Appstore, enter your [login](/support/getting-started/#login-types) once, and the channel list is there each time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Open Find and Search', body: 'On the Fire TV home screen, highlight Find and choose Search. You can also hold the microphone button on the remote and say the player’s name.' },
      { title: 'Download the player', body: 'Open the app page, press Get or Download and wait until the button changes to Open. Unsure which player to pick? [Ask us](/contact/) before you install anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or closes by itself', a: 'Go to Settings → Applications → Manage Installed Applications, select the player and choose Clear cache, then Force stop. Restart the stick from Settings → My Fire TV → Restart. A stick that is almost full is the usual cause, so delete apps you do not use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield take their players straight from Google Play. After login, LunoTV feels like a built-in TV app, and the same login also runs on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Open Google Play', body: 'On Google TV, go to the Apps tab and choose Search for apps. On older Android TV models, start the Google Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team recommended (see [getting started](/support/getting-started/#choosing-a-player)), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app freezes on its start screen', a: 'Open Settings → Apps, select the player and clear its cache and data. Restart through Settings → System → Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs use Tizen and have a store with many IPTV players. Some apps let you type your LunoTV login on the TV, others show a device code you activate on the player’s website. [LG owners](/installation/lg-tv/) follow almost the same route.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Go to Apps in Smart Hub', body: 'Press Home on the remote, move to Apps and use the search icon to find the player our team named.' },
      { title: 'Install and open it', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login form, write it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or computer, enter the code and add your LunoTV M3U link or Xtream details. Other apps let you log in on the TV. You can also send the code to the [LunoTV team](/contact/) and we will check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'I cannot find the player in the store', a: 'Store catalogues differ by country and model year. Ask us for another app that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as a simple workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS and use the LG Content Store. Install a player there and LunoTV streams on the TV with no extra box. The steps are close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models simply call Apps.' },
      { title: 'Install the player', body: 'Search for the player we recommended, choose Install and start it from the home bar once it is ready.' },
      { title: 'Register the TV or sign in', body: 'If the app shows a MAC address or device key, register it on the player’s website together with your LunoTV playlist. If not, type the login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks choppy', a: 'Switch off TruMotion (motion smoothing) in the picture settings and use a network cable if you can. The [buffering guide](/blog/fix-iptv-buffering/) explains why wired is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, LunoTV plays inside an App Store player controlled with the Siri Remote, a very tidy living-room setup. Guides for other devices are in the [install hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K running a current version of tvOS'],
    steps: [
      { title: 'Open the App Store', body: 'On the home screen open the App Store and choose Search.' },
      { title: 'Download the player', body: 'Find the player we suggested, select Get and open it when the download finishes.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and choose Restart, or go to Settings → System → Restart. If that fails, delete and reinstall the app, and [tell us](/contact/) if it keeps happening.' },
    ],
  },
  mag: {
    intro:
      'MAG boxes need no app. They load LunoTV from a portal that recognises the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#login-types) to type into the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the sticker under the box (it usually starts with 00:1A:79)'],
    steps: [
      { title: 'Send the MAC address', body: 'Message the MAC address from the sticker to LunoTV [on WhatsApp](/contact/). We attach it to your plan and answer with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box, go to Settings → System settings → Servers → Portals.' },
      { title: 'Add the portal', body: 'Name Portal 1 “LunoTV”, type the portal URL exactly as sent and press OK to save.' },
      { title: 'Restart the box', body: 'Choose Restart portal, or unplug the box for ten seconds. The LunoTV channel list loads while it starts.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” appears on start-up', a: 'Compare the MAC address you sent with the sticker, character by character, check the portal URL for typos and restart. The [login types article](/support/getting-started/#login-types) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, LunoTV travels with you on iPhone and iPad: into the kitchen, the garden or a hotel abroad. At home it pairs well with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: show it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Centre and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings → Mobile Data (Cellular) and allow the player to use data. Live TV uses a lot of it, and the [buffering guide](/blog/fix-iptv-buffering/) has tips to cut usage.' },
    ],
  },
  android: {
    intro: 'Google Play has plenty of IPTV players for Android phones and tablets, so LunoTV goes wherever you have a [stable connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel plays to send it to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Open Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can use a dedicated IPTV player from the Microsoft Store or load the playlist into a media player such as VLC. The [Mac guide](/installation/mac/) follows nearly the same steps.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Pick a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media → Open Network Stream, paste your [M3U link](/support/getting-started/#login-types) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to see the full playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC only plays one channel', a: 'Open View → Playlist (Ctrl + L) to list all channels and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch LunoTV in a native Mac App Store player or open the playlist in VLC, just like on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Pick a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your LunoTV login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#login-types) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window → Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval under System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player is best on ${d.short}?`,
          a: 'Apps change often, so the [LunoTV team](/contact/) names one that runs well on your exact model today. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Put the player on every device you own. How many may stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
