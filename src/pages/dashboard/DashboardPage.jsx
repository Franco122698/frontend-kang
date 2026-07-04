import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const cards = [
  {
    title: "Books",
    description: "Manage catalog and inventory.",
    path: "/books",
  },
  {
    title: "Users",
    description: "Control staff and member access.",
    path: "/users",
  },
];

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="page-card">
      <h1>Dashboard</h1>
      <p className="muted-text">Welcome back, {user?.name || "Guest"}.</p>
      <div className="card-grid">
        {cards.map((card) => (
          <Link key={card.title} to={card.path} className="info-card">
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
