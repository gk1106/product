import "./Home.css";

function Home() {
    return (
        <main className="home-page">

            {/* Hero Section */}
            <section className="home-hero">

                <div className="hero-content">
                    <span className="home-eyebrow">
                        OBJECT. — CURATED FOR EVERYDAY
                    </span>

                    <h1>
                        Find beauty in
                        <br />
                        the <span>everyday.</span>
                    </h1>

                    <p>
                        Discover thoughtfully selected products
                        designed to bring a little more beauty
                        into your everyday life.
                    </p>

                    <a href="/products" className="shop-button">
                        Explore Collection
                        <span>↗</span>
                    </a>

                    <div className="hero-note">
                        <span>01 / 03</span>
                        <span>CURATED WITH CARE</span>
                    </div>
                </div>

                <div className="hero-visual">
                    <img
                        src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=1000"
                        alt="Minimal lifestyle collection"
                    />

                    <div className="floating-note">
                        <span>THE NEW EDIT</span>
                        <h3>Simple things.<br />Beautiful living.</h3>
                    </div>
                </div>

            </section>

            {/* Category Section */}
            <section className="home-categories">

                <div className="category-heading">
                    <div>
                        <span className="home-eyebrow">
                            EXPLORE OUR WORLD
                        </span>
                        <h2>Made for your everyday.</h2>
                    </div>

                    <a href="/products">
                        View everything ↗
                    </a>
                </div>

                <div className="category-grid">

                    <a href="/products" className="category-card beauty">
                        <img
                            src="https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=800"
                            alt="Beauty collection"
                        />
                        <div className="category-overlay">
                            <span>01 — DISCOVER</span>
                            <h3>Beauty</h3>
                        </div>
                    </a>

                    <a href="/products" className="category-card lifestyle">
                        <img
                            src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800"
                            alt="Lifestyle collection"
                        />
                        <div className="category-overlay">
                            <span>02 — DISCOVER</span>
                            <h3>Everyday Living</h3>
                        </div>
                    </a>

                </div>

            </section>

            {/* Closing Section */}
            <section className="home-closing">
                <span>THE OBJECT. PHILOSOPHY</span>

                <h2>
                    Less noise.
                    <br />
                    More <em>meaning.</em>
                </h2>

                <a href="/products">
                    Find your next favourite ↗
                </a>
            </section>

        </main>
    );
}

export default Home;