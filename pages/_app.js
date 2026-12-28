import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import '../styles/globals.css';

const links = [['/', 'Home'], ['/services', 'Services'], ['/contact', 'Contact']];

export default function App({ Component, pageProps }) {
  const { pathname } = useRouter();

  return (
    <>
      <Head>
        <title>Al Shifa Clinic</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <header>
        <div className="wrap bar">
          <Link href="/" className="brand"><span>+</span> Al Shifa Clinic</Link>
          <nav>
            {links.map(([href, label]) => (
              <Link key={href} href={href} className={pathname === href ? 'active' : ''}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="wrap">
        <Component {...pageProps} />
      </main>
      <footer>© {new Date().getFullYear()} Al Shifa Clinic</footer>
    </>
  );
}
