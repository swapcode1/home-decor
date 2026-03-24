import "./skeleton.css";

const SkeletonCard = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton-image shimmer"></div>
      <div className="skeleton-text shimmer"></div>
      <div className="skeleton-text short shimmer"></div>
      <div className="skeleton-button shimmer"></div>
    </div>
  );
};

export default SkeletonCard;
