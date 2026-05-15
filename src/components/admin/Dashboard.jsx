import "./Dashboard.css";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const handleButtonClick = () => {
    navigate("/product"); // Navigates to the '/profile' route
  };
  const handClick = () => {
    navigate("/product"); // Navigates to the '/profile' route
  };
  return (
    <div className="dashboard">
      <h1 className="dashboard-title">Admin Dashboard</h1>

      <div className="card-grid">
        <div className="card">
          <span className="card-label">Users</span>
          <span className="card-value">1,248</span>
          <span className="card-link">View details →</span>
        </div>

        <div className="card">
          <span className="card-label">Products</span>
          <span className="card-value">342</span>
          <span className="card-link" Onclick={handleButtonClick}>
            View details →
          </span>
        </div>

        <div className="card">
          <span className="card-label">Orders</span>
          <span className="card-value">876</span>
          <span className="card-link" Onclick={handClick}>
            View details →
          </span>
        </div>
      </div>
    </div>
  );
}
