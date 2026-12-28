import Link from 'next/link';

export default function Home() {
  return (
    <section className="hero">
      <h1>Al Shifa Clinic</h1>
      <p>Trusted care for you and your family.</p>
      <div className="actions">
        <Link href="/services" className="button">Services</Link>
        <Link href="/contact" className="button outline">Contact</Link>
      </div>
    </section>
  );
}
