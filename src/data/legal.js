import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that reflect how this website really works (no
 * customer accounts, no tracking cookies, no payments on the site; forms only
 * prepare a WhatsApp message). Bracketed placeholders mark details the
 * operator still has to supply. Have them reviewed, ideally by a lawyer;
 * while `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-07';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“LunoTV”, “we”, “us”)` : 'LunoTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'LunoTV | Terms of Service: Orders, Screens & Household Use',
    metaDescription: 'LunoTV terms of service for the best IPTV subscription: how orders are confirmed, how many screens a plan allows, household use, refunds and support rules.',
    description: 'The rules that apply when you browse this website or subscribe to a LunoTV plan.',
    sections: [
      { h: '1. Who these terms cover', p: [`These terms apply to everyone who visits ${domain} and to every subscription supplied by ${operator}. By placing an order you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service', p: ['LunoTV gives you access to an internet television service. After your order is confirmed we send a login that you type into a compatible player app made by someone else. We do not build, sell or control those apps.', 'The channel and VOD line-up changes over time. If one channel matters to you, ask [the team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. How to order and pay', p: ['Orders are placed by messaging us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. The website takes no payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan allows a fixed number of screens to play together. You may install the player on more devices, but only that number can stream at once.', 'Your login is for your own household. Giving it to people outside your home, reselling it or posting it online is not allowed, and such lines may be suspended. Reselling is only possible through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service for anything unlawful, not to disrupt it, not to record or redistribute streams, and not to bypass its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests follow our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service running smoothly, but results also depend on your internet line, your device and third-party apps, none of which we control. We cannot promise service without interruption.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. Our [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['As far as the law allows, LunoTV is not responsible for indirect or consequential loss linked to using the service. Nothing here takes away your legal rights as a consumer.'] },
      { h: '10. Changes', p: ['We may update these terms from time to time. The date at the top of the page shows the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms can be sent to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'LunoTV | Privacy Policy: No Accounts, No Tracking Cookies',
    metaDescription: 'LunoTV privacy policy: no user accounts or tracking cookies, forms that only open WhatsApp, the small amount of subscription data we keep and your data rights.',
    description: 'What this website and the LunoTV team collect, why, and what you can do about it.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy explains how ${operator} handles personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['The website has no customer accounts and does not store what you type in forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work inside your browser and open WhatsApp with a prepared message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data such as IP address, browser type and requested pages, in order to deliver the site securely.'] },
      { h: '3. Cookies and storage', p: ['We do not use advertising or analytics cookies. The site keeps one session flag in your browser so the WhatsApp tip stays closed after you dismiss it. If that changes, we will update this policy and ask for consent where required.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we can see your number, profile name and messages. We use them to reply, handle your order and provide support. WhatsApp is operated by WhatsApp LLC / Meta, and its own privacy policy covers how it processes messages.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. How long we keep it', p: ['Subscription and support records are kept while they are needed to run the service and meet legal duties, and are then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. We share it only with providers that are needed to operate the service, or when the law requires it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you additional rights.`] },
      { h: '9. Updates', p: ['This policy may change. The “last updated” date above marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'LunoTV | Refund Policy: 5-Day Window for Technical Faults',
    metaDescription: 'LunoTV refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, you may ask for a refund. Steps and conditions in full.',
    description: 'When a LunoTV subscription can be refunded and how to ask.',
    sections: [
      { h: '1. Check before you buy', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or specific channels before paying. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault prevents you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If we cannot fix it in that time, you may ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To request a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot solve. They normally do not apply when the cause is an internet line below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try to fix it first', p: ['Most problems, such as [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are solved quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds go back through the original payment method where possible. The time it takes depends on that method.'] },
      { h: '6. Your statutory rights', p: ['This policy does not limit any rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'LunoTV | DMCA & Copyright Policy: Notices & Counter-Notices',
    metaDescription: 'LunoTV DMCA and copyright policy: how rights holders submit a notice, what it must contain, how counter-notices work and how repeat infringement is treated.',
    description: 'How rights holders can raise a copyright concern with LunoTV, and how counter-notices are handled.',
    sections: [
      { h: '1. Our position', p: ['LunoTV respects the rights of content owners and expects its customers to do the same. We review every copyright notice and act on valid ones, which can mean removing or disabling access to the material concerned.'] },
      { h: '2. Submitting a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should contain:`], list: ['A physical or electronic signature of the rights holder or of a person authorised to act for them', 'A description of the copyrighted work you believe has been infringed', 'The material or channel in question, described precisely enough for us to locate it', 'Your full name, postal address, phone number and email address', 'A statement that you believe in good faith that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed by mistake, you may send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['We may suspend or end the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this website belong to their owners and appear only to describe [compatibility](/devices/). Naming them does not imply endorsement.'] },
    ],
  },
};
