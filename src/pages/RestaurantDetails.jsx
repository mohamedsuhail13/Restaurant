import { Link, useParams } from 'react-router-dom';
import restaurants from '../data/restaurants.json';

function RestaurantDetails() {
  const { id } = useParams();
  const restaurant = restaurants.find((item) => item.info.id === id);

  if (!restaurant) {
    return (
      <section className="detail-page">
        <h1>Restaurant not found</h1>
        <p>The selected restaurant could not be found.</p>
        <Link to="/" className="back-link">← Back to home</Link>
      </section>
    );
  }

  const info = restaurant.info;

  return (
    <section className="detail-page">
      <Link to="/" className="back-link">← Back to restaurants</Link>
      <img
        src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_508,h_320/${info.cloudinaryImageId}`}
        alt={info.name}
      />
      <h1>{info.name}</h1>
      <p className="meta">{info.areaName} • {info.locality}</p>
      <p>{info.cuisines.join(', ')}</p>
      <p><strong>Cost:</strong> {info.costForTwo}</p>
      <p><strong>Rating:</strong> ⭐ {info.avgRating}</p>
      <p><strong>Reviews:</strong> {info.totalRatingsString || 'N/A'}</p>
      <p><strong>Status:</strong> {info.opened ? 'Open now' : 'Closed'}</p>
    </section>
  );
}

export default RestaurantDetails;
