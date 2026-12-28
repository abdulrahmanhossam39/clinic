export default function Contact() {
  return (
    <>
      <h1>Contact us</h1>
      <p className="muted">Call to book your appointment.</p>
      <dl className="card">
        <dt>Address</dt>
        <dd>12 El Bahr Street, Tanta</dd>
        <dt>Booking number</dt>
        <dd><a href="tel:01000000000">010 0000 0000</a></dd>
        <dt>Working hours</dt>
        <dd>Saturday to Thursday, 10 AM to 9 PM</dd>
      </dl>
    </>
  );
}
