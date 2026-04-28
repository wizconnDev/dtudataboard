export default function StatCard({ title, value, sub }) {
  return (
    <div className="card">
      <div className="cardHeader">
        <div>
          <div className="cardTitle">{title}</div>
          <div className="cardSub">{sub}</div>
        </div>
        <div className="badge">Live</div>
      </div>

      <div className="bigValue">{value}</div>
    </div>
  );
}
