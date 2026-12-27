import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy',
}

// [[address|words]] marks a link.
const SECTIONS = [
  {
    "heading": "Who is responsible",
    "paragraphs": [
      "Page counting on this site is run by Aquilops LLC, which hosts it. Contact us through [[https://aquilops.org/contact|the Aquilops contact page]]."
    ]
  },
  {
    "heading": "Page counting",
    "paragraphs": [
      "In Europe, the UK and other places where the law requires your permission first, we count visits only if you say yes. Elsewhere we count visits unless you turn it off under “Privacy choices”. We tell the two apart by your device’s time zone, which is not sent to us.",
      "We use Vercel Web Analytics to see which pages get visited. It records the time, the page address, the site you came from, your rough location (country, region and city), your device type, operating system and browser. It sets no cookies. Visitors are told apart by a code made from the request, which is discarded after 24 hours. Anything after a ? or # in the address is removed before it is sent.",
      "Where we ask you first, our legal basis is your consent (GDPR article 6(1)(a)). We can view these counts for 12 months; Vercel may keep them longer. Vercel Inc., in the United States, processes this data for us."
    ]
  },
  {
    "heading": "Changing your mind",
    "paragraphs": [
      "Use “Privacy choices” at the top of the map page, or at the bottom of this page, at any time. Saying no changes nothing about how the site works."
    ]
  },
  {
    "heading": "Hosting",
    "paragraphs": [
      "Vercel receives your IP address and request details to deliver the pages and keep the site secure. Our legal basis is legitimate interest."
    ]
  },
  {
    "heading": "Saved in your browser",
    "paragraphs": [
      "Your yes or no to page counting, for six months."
    ]
  },
  {
    "heading": "Other services this site uses",
    "paragraphs": [
      "The maps come from the GPlates Web Service and the fossil records from the Paleobiology Database. This site’s own server asks them for the period and fossil group you pick, so your browser does not contact them.",
      "The page counting question does not cover these requests. Links to other sites, such as GPlates, follow those sites’ own rules."
    ]
  },
  {
    "heading": "Your rights",
    "paragraphs": [
      "You can ask to see, correct or delete personal data about you, object to its use, and complain to your local data protection authority."
    ]
  }
]

function Paragraph({ text }: { text: string }) {
  const link = /^(.*)\[\[(.+?)\|(.+?)\]\](.*)$/.exec(text)
  if (!link) return <p className="mt-2">{text}</p>
  return (
    <p className="mt-2">
      {link[1]}
      <a href={link[2]} className="underline">{link[3]}</a>
      {link[4]}
    </p>
  )
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-gray-200">
      <header className="bg-gradient-to-r from-blue-900 to-blue-700 p-6 text-white shadow-lg">
        <a href="/" className="text-sm text-blue-100 underline">Back to the map</a>
        <h1 className="mt-2 text-4xl font-bold">Privacy</h1>
        <p className="mt-2 text-blue-100">Last updated December 27, 2026</p>
      </header>
      <div className="mx-auto max-w-2xl p-6 leading-relaxed">
        {SECTIONS.map((section) => (
          <section key={section.heading} className="mb-6">
            <h2 className="text-lg font-semibold text-blue-900 dark:text-blue-100">{section.heading}</h2>
            {section.paragraphs.map((text) => <Paragraph key={text} text={text} />)}
          </section>
        ))}
        <button type="button" data-consent-open="" className="font-semibold text-blue-700 underline dark:text-blue-300">
          Privacy choices
        </button>
      </div>
    </main>
  )
}
