export default function Card({ title, description, onClick }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{description}</p>
      {onClick && <button onClick={onClick}>Open</button>}
    </div>
  );
}