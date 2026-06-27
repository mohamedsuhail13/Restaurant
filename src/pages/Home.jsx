import { Link } from 'react-router-dom';
import restaurants from '../data/restaurants.json';

function Home() {
  return (
    <div>
      <section className="hero">
        <h1>Discover your next favorite restaurant</h1>
        <p>Browse handpicked dining spots with ratings, locations, and cuisine options.</p>
      </section>

      <section className="grid">
        {restaurants.map((restaurant) => {
          const info = restaurant.info;
          return (
            <article key={info.id} className="card">
              <img
                src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_508,h_320/${info.cloudinaryImageId}`}
                alt={info.name}
              />
              <div className="card-body">
                <h3>{info.name}</h3>
                <p className="meta">{info.areaName} • {info.locality}</p>
                <p className="meta">{info.cuisines.join(', ')}</p>
                <p className="meta">⭐ {info.avgRating} • {info.costForTwo}</p>
                <Link to={`/restaurant/${info.id}`} className="badge">
                  View Details
                </Link>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}

export default Home;
