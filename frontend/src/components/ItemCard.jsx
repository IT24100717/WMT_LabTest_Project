import { Link } from "react-router-dom";

function ItemCard({ item, onDelete }) {
  const discountedPrice =
    item.discount > 0
      ? (item.price * (1 - item.discount / 100)).toFixed(2)
      : null;

  return (
    <div className="card">
      <div className="card-image-wrapper">
        <img
          src={item.imageUrl || "https://placehold.co/400x220?text=No+Image"}
          alt={item.name}
          className="card-image"
        />
        {item.discount > 0 && (
          <span className="discount-badge">-{item.discount}%</span>
        )}
      </div>

      <h3>{item.name}</h3>
      <p><strong>Category:</strong> {item.category}</p>

      <p className="price-row">
        <strong>Price:</strong>&nbsp;
        {discountedPrice ? (
          <>
            <span className="price-original">Rs.{item.price.toFixed(2)}</span>
            <span className="price-discounted">Rs.{discountedPrice}</span>
          </>
        ) : (
          <span>Rs.{item.price.toFixed(2)}</span>
        )}
      </p>

      <p>{item.description}</p>

      <div className="card-actions">
        <Link className="btn secondary" to={`/edit-item/${item._id}`}>Edit</Link>
        <button className="btn danger" onClick={() => onDelete(item._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default ItemCard;