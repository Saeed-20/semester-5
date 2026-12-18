// Lab Task 3: props with children and a default title
export default function Card({ title = 'Untitled', children }) {
  return (
    <section className="card">
      <h3>{title}</h3>
      {children}
    </section>
  );
}
