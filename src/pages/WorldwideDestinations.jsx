import { useSearchParams, Link } from 'react-router-dom';
import worldwideDestinations from '../data/worldwideDestinations';

import './WorldwideDestinations.css';

const WorldwideDestinations = () => {
    const [searchParams] = useSearchParams();

    const selectedCategory = searchParams.get('category');

    const filteredDestinations = worldwideDestinations.filter(
        (destination) =>
            destination.category.toLowerCase() ===
            selectedCategory?.toLowerCase()
    );

    return (
        <main className="worldwide-page">
            <section className="worldwide-container">

                <div className="worldwide-heading">
                    <h1>
                        {selectedCategory
                            ? `${selectedCategory} Destinations`
                            : 'Worldwide Destinations'}
                    </h1>

                    <p>
                        Discover amazing destinations and explore
                        unforgettable travel experiences.
                    </p>
                </div>

                {filteredDestinations.length > 0 ? (
                    <div className="worldwide-grid">
                        {filteredDestinations.map((destination) => (
                            <Link
                                to={`/destination-packages/${destination.id}`}
                                className="worldwide-card"
                                key={destination.id}
                            >
                                <img
                                    src={destination.image}
                                    alt={destination.name}
                                />

                                <div className="worldwide-card-content">
                                    <h2>{destination.name}</h2>
                                    <p>{destination.description}</p>
                                    <span>Explore Packages</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="worldwide-empty">
                        <h2>No destinations available yet</h2>
                        <p>
                            We're adding exciting destinations to this
                            category. Please check back soon.
                        </p>
                        <Link to="/">Back to Home</Link>
                    </div>
                )}

            </section>
        </main>
    );
};

export default WorldwideDestinations;