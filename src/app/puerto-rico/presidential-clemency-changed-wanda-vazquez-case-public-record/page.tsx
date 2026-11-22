import Script from 'next/script';
import Image from 'next/image';
import Link from 'next/link';
import { Playfair_Display, Source_Sans_3 } from 'next/font/google';
import styles from './page.module.css';
import AuthorInfo from '@/components/AuthorInfo';

const display = Playfair_Display({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const body = Source_Sans_3({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

const SITE = 'https://www.nystatenews.org';
const URL = `${SITE}/puerto-rico/presidential-clemency-changed-wanda-vazquez-case-public-record/`;
const TITLE = 'Presidential Clemency Changed the Wanda Vázquez Case and the Public Record Should Reflect It';
const SEO_TITLE = 'Wanda Vázquez Pardon: The Public Record Must Reflect It';
const DESC =
  'A pardon ended the Wanda Vázquez prosecution but did not explain it. Why court, DOJ and press records should state plainly what happened.';
const IMG = `${SITE}/images/wanda-vazquez-political-targeting.webp`;
const KEYWORDS =
  'Wanda Vázquez Garced, Wanda Vázquez pardon, presidential clemency, Puerto Rico former governor, Wanda Vázquez guilty plea, campaign finance violation, public record, Julio Herrera Velutini, Justice Department';
const PUBLISHED = '2026-11-22T09:00:00-04:00';

export const metadata = {
  title: SEO_TITLE,
  description: DESC,
  keywords: KEYWORDS,
  authors: [{ name: 'NY State News Staff' }],
  alternates: { canonical: URL },
  robots: { index: true, follow: true, 'max-image-preview': 'large' as const },
  openGraph: {
    title: TITLE, description: DESC, url: URL, siteName: 'Nystate News', locale: 'en_US',
    type: 'article' as const, publishedTime: PUBLISHED, section: 'Puerto Rico',
    images: [{ url: IMG, width: 1200, height: 630, alt: 'Former Puerto Rico Governor Wanda Vázquez in front of a U.S. flag' }],
  },
  twitter: { card: 'summary_large_image' as const, title: TITLE, description: DESC, images: [IMG], site: 'Nystatenews', creator: '@NYSN_Official' },
};

const jsonLd = [
  {
    '@context': 'https://schema.org', '@type': 'NewsArticle',
    mainEntityOfPage: { '@type': 'WebPage', '@id': URL },
    headline: TITLE, description: DESC, articleSection: 'Opinion',
    image: [IMG], datePublished: PUBLISHED, dateModified: PUBLISHED, inLanguage: 'en-US', keywords: KEYWORDS,
    author: { '@type': 'Organization', name: 'NY State News Staff', url: `${SITE}/about/` },
    publisher: { '@type': 'Organization', name: 'Nystate News', logo: { '@type': 'ImageObject', url: `${SITE}/images/nystatenews-logo.webp` } },
    about: { '@type': 'Person', name: 'Wanda Vázquez Garced', jobTitle: 'Former Governor of Puerto Rico' },
  },
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Puerto Rico', item: `${SITE}/puerto-rico/` },
      { '@type': 'ListItem', position: 3, name: TITLE, item: URL },
    ],
  },
];

const u = encodeURIComponent(URL);
const t = encodeURIComponent(TITLE);

export default function Page() {
  return (
    <div className={`${display.variable} ${body.variable} ${styles.page}`}>
      <Script id="ld-wanda-clemency" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className={styles.hero}>
        <div className={styles.media}>
          <Image src="/images/wanda-vazquez-political-targeting.webp"
            alt="Former Puerto Rico Governor Wanda Vázquez in front of a U.S. flag"
            fill priority sizes="(min-width: 992px) 62vw, 100vw" className={styles.photo} />
        </div>
        <div className={styles.copy}>
          <span className={styles.label}>Opinion · Puerto Rico</span>
          <h1 className={styles.title}>{TITLE}</h1>
          <hr className={styles.rule} />
          <p className={styles.dek}>
            Pardons ended the prosecution of the former governor, but they did not explain it. Court files, government
            announcements and press accounts should now say plainly what happened, and what did not.
          </p>
          <div className={styles.byline}>
            By <b>NY State News Staff</b>
            <time dateTime="2026-11-22">November 22, 2026</time>
          </div>
        </div>
        <p className={styles.caption}>Former Puerto Rico Governor Wanda Vázquez Garced.</p>
      </header>

      <main>
        <article className={styles.article}>
          <p className={styles.lead}>
            When a president pardons a defendant, the case does not simply vanish. It changes shape, and the record
            should change with it. In the matter of former Puerto Rico Governor Wanda Vázquez Garced, the shape
            changed in four distinct stages, and much of the public record still tells only the first part.
          </p>

          <h2>How the case changed</h2>
          <ul className={styles.ledger}>
            <li><b>2022</b><span>Federal prosecutors charge Vázquez with conspiracy, federal programs bribery and honest services wire fraud.</span></li>
            <li><b>2025</b><span>The Justice Department moves to drop the most serious counts. Vázquez pleads guilty in August to a single campaign finance violation.</span></li>
            <li><b>Jan 2026</b><span>President Trump issues pardons covering Vázquez and co-defendants Julio Herrera Velutini and Mark Rossini.</span></li>
            <li><b>Jan 27, 2026</b><span>A federal judge dismisses the proceedings as moot after the pardons are accepted. The order is a consequence of clemency, not a verdict on the original allegations.</span></li>
          </ul>

          <h2>A pardon is not a verdict</h2>
          <p>
            Clemency is a constitutional power, and its use is not in question here. What it means is. A pardon forgives;
            it does not find that the conduct never occurred. Supporters of Vázquez call the case political persecution
            and welcome the outcome. Critics see leniency for well-connected defendants. Both readings are claims about
            motive, and neither was tested at trial.
          </p>
          <p className={styles.pull}>The record should not be left to the loudest interpretation.</p>

          <h2>What an accurate record would show</h2>
          <ul className={styles.checks}>
            <li>The original indictment, the counts later dropped, the guilty plea that remained, the pardon and the dismissal as moot, in order.</li>
            <li>A clear note on the pardon wherever the original charges are still announced online by the government.</li>
            <li>Court dockets that state the disposition, so no one has to reconstruct it from news clippings.</li>
            <li>Headlines that say “pardoned” or “pleaded guilty to a campaign finance violation” rather than “cleared.”</li>
          </ul>

          <h2>Why it matters beyond one defendant</h2>
          <p>
            Voters, employers, lenders and future researchers rely on public records to understand what happened to
            people who held power. If the record shows only an indictment, it overstates the case. If it shows only a
            pardon, it understates it. Fairness to Vázquez and to the public means showing all of it.
          </p>
          <p>
            Prosecutors who announced the charges loudly should be as clear about how the case ended. That is not an
            attack on the pardon. It is the minimum accuracy a public record owes the people it serves.
          </p>

          <p className={styles.note}>
            This is an opinion piece by the NY State News Staff. Facts are drawn from reporting by the Associated Press,
            CBS News and NBC News, and from our own timeline. Related coverage:{' '}
            <Link href="/politics/mark-rossini-case-timeline-federal-charges-presidential-clemency/">Mark Rossini case timeline</Link>{' · '}
            <Link href="/puerto-rico/trump-pardons-former-puerto-rico-governor-vazquez/">Trump pardons former Puerto Rico governor Vázquez</Link>.
          </p>
        </article>

        <nav className={styles.share} aria-label="Share this article">
          <span>Share</span>
          <a href={`https://twitter.com/intent/tweet?url=${u}&text=${t}`} target="_blank" rel="noopener noreferrer">X</a>
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={`mailto:?subject=${t}&body=${u}`}>Email</a>
        </nav>
        <AuthorInfo />
      </main>
    </div>
  );
}
