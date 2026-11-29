
import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import worldwideDestinations from '../data/worldwideDestinations';

import './DestinationPackages.css';

const DestinationPackages = () => {
    const { id } = useParams();

    const destination = worldwideDestinations.find(
        (item) => item.id === id
    );

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        packageId: '',
        travelDate: '',
        travellers: '2',
        message: '',
    });

    const [submitted, setSubmitted] = useState(false);
    const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

    if (!destination) {
        return (
            <main className="packages-page">
                <div className="packages-not-found">
                    <h1>Destination Not Found</h1>
                    <Link to="/worldwide-destinations">
                        Back to Destinations
                    </Link>
                </div>
            </main>
        );
    }

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));

        setSubmitted(false);
    };

    const handlePackageSelect = (packageId) => {
        setFormData((previousData) => ({
            ...previousData,
            packageId,
        }));

        setSubmitted(false);
        setIsEnquiryOpen(true);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        setSubmitted(true);

        setFormData({
            name: '',
            email: '',
            phone: '',
            packageId: '',
            travelDate: '',
            travellers: '2',
            message: '',
        });
    };

    const benefits = [
        'Best Value Offers',
        'Easy To Book',
        'Instant Quotes',
        'Promotional Discounts',
        'Accurate Descriptions',
        'Best In Class Accommodations',
        'Solo, Groups & Couples Tours',
        'Proven Track Record',
        '24X7 Help Desk',
        '100% Secured Payments',
        'No Hidden Cost',
    ];

    return (
        <main className="packages-page">

            {/* DESTINATION HERO */}
            <section className="destination-hero">
                <img
                    src={destination.image}
                    alt={destination.name}
                />

                <div className="destination-hero-content">
                    <span>{destination.category}</span>
                    <h1>{destination.name}</h1>
                    <p>{destination.description}</p>
                </div>
            </section>

            {/* DESTINATION PACKAGES */}
            <section className="destination-booking-container">

                <div className="destination-packages-column">

                    <div className="packages-heading">
                        <h2>
                            {destination.name} Tour Packages
                        </h2>

                        <p>
                            Choose your perfect holiday package.
                        </p>
                    </div>

                    <div className="packages-grid">
                        {destination.packages.map((tourPackage) => (
                            <article
                                className="package-card"
                                key={tourPackage.id}
                            >
                                <div className="package-card-content">

                                    <h3>{tourPackage.name}</h3>

                                    <p>
                                        {tourPackage.description}
                                    </p>

                                    <div className="package-duration">
                                        <span>Duration</span>
                                        <strong>
                                            {tourPackage.duration}
                                        </strong>
                                    </div>

                                    <div className="package-price">
                                        <span>Starting from</span>
                                        <strong>
                                            {tourPackage.price}
                                        </strong>
                                    </div>

                                    <button
                                        type="button"
                                        className="package-enquiry-btn"
                                        onClick={() =>
                                            handlePackageSelect(
                                                tourPackage.id
                                            )
                                        }
                                    >
                                        Enquire Now
                                    </button>

                                </div>
                            </article>
                        ))}
                    </div>

                </div>

            </section>

            {/* INFORMATION FOOTER */}
            <section className="destination-information-footer">

                {/* WHY BOOK WITH US */}
                <div className="why-book-section">
                    <h2>Why Book with Travel Explorers</h2>

                    <ul>
                        {benefits.map((benefit) => (
                            <li key={benefit}>
                                {benefit}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* CONTACT US */}
                <div className="more-queries-section">
                    <h2>More Queries – Contact Us</h2>

                    <p>
                        Our experienced customer service team can
                        help you find exactly what you need and
                        provide advice on our products.
                    </p>

                    <div className="contact-detail">
                        <strong>Call:</strong>

                        <a href="tel:+919816566645">
                            +91-9716565462
                        </a>

                        <a href="tel:+919805374009">
                            +91-9636286839
                        </a>
                    </div>

                    <div className="contact-detail">
                        <strong>Mail:</strong>

                        <a href="mailto:info@travelexplorer.in">
                            info@terraquestexplorer.in
                        </a>

                        <a href="mailto:travelexplorers@hotmail.com">
                            terraquestexplorer@hotmail.com
                        </a>
                    </div>
                </div>

            </section>

            {/* ENQUIRY MODAL */}
            {isEnquiryOpen && (
                <>
                    <button
                        type="button"
                        className="enquiry-modal-backdrop"
                        aria-label="Close enquiry modal"
                        onClick={() => setIsEnquiryOpen(false)}
                    />

                    <div className="enquiry-modal-wrapper">
                        <section
                            className="enquiry-modal"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="enquiry-modal-title"
                        >
                            <div className="enquiry-modal-header">
                                <div>
                                    <h2 id="enquiry-modal-title">
                                        Send an Enquiry
                                    </h2>

                                    <p>
                                        Share your travel details and
                                        we'll help you plan your trip.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    className="enquiry-modal-close"
                                    onClick={() =>
                                        setIsEnquiryOpen(false)
                                    }
                                    aria-label="Close"
                                >
                                    &times;
                                </button>
                            </div>

                            {submitted && (
                                <div
                                    className="enquiry-success"
                                    role="status"
                                >
                                    Thank you! Your enquiry has been
                                    submitted successfully.
                                </div>
                            )}

                            <form
                                className="package-enquiry-form"
                                onSubmit={handleSubmit}
                            >
                                <div className="form-group">
                                    <label htmlFor="enquiry-name">
                                        Full Name *
                                    </label>

                                    <input
                                        id="enquiry-name"
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="enquiry-email">
                                        Email Address *
                                    </label>

                                    <input
                                        id="enquiry-email"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="enquiry-phone">
                                        Phone Number *
                                    </label>

                                    <input
                                        id="enquiry-phone"
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Enter your phone number"
                                        pattern="[0-9+() -]{7,20}"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="enquiry-package">
                                        Select Package *
                                    </label>

                                    <select
                                        id="enquiry-package"
                                        name="packageId"
                                        value={formData.packageId}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">
                                            Choose a package
                                        </option>

                                        {destination.packages.map(
                                            (tourPackage) => (
                                                <option
                                                    key={tourPackage.id}
                                                    value={tourPackage.id}
                                                >
                                                    {tourPackage.name}
                                                </option>
                                            )
                                        )}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="enquiry-date">
                                        Preferred Travel Date *
                                    </label>

                                    <input
                                        id="enquiry-date"
                                        type="date"
                                        name="travelDate"
                                        value={formData.travelDate}
                                        onChange={handleChange}
                                        min={
                                            new Date()
                                                .toISOString()
                                                .split('T')[0]
                                        }
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="enquiry-travellers">
                                        Number of Travellers *
                                    </label>

                                    <input
                                        id="enquiry-travellers"
                                        type="number"
                                        name="travellers"
                                        value={formData.travellers}
                                        onChange={handleChange}
                                        min="1"
                                        max="100"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="enquiry-message">
                                        Additional Message
                                    </label>

                                    <textarea
                                        id="enquiry-message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Tell us about your travel requirements"
                                        rows="3"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="submit-enquiry-btn"
                                >
                                    Submit Enquiry
                                </button>
                            </form>

                        </section>
                    </div>
                </>
            )}

        </main>
    );
};

export default DestinationPackages;
