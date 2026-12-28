const services = [
  ['General checkup', 'Routine exams, diagnosis and follow-up for adults.'],
  ['Dentistry', 'Cleaning, fillings and everyday dental care.'],
  ['Pediatrics', 'Growth checks, vaccinations and care for children.'],
  ['Lab tests', 'Blood work and common medical tests on site.'],
];

export default function Services() {
  return (
    <>
      <h1>Our services</h1>
      <p className="muted">Care for the whole family in one place.</p>
      <ul className="grid">
        {services.map(([name, text]) => (
          <li key={name} className="card">
            <h2>{name}</h2>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
