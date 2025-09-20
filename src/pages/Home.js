import React from "react";
import "./../Style/home.css";

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <header className="hero">
        <div className="overlay">
          <h1>Luxury Perfume Collection</h1>
          <p>Discover the real,new and luxury  fragrance.</p>
          <a href="/shop" className="btn btn-primary">Shop Now</a>
        </div>
      </header>

      {/* Featured Collection */}
      <section className="featured-collection container text-center my-5">
        <h2>Our Collection</h2>
        <div className="row">
          <div className="col-md-4">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6g9qHRjFN1hzDBhfCl6v7w2Eyh3qG6vZz8w&s" alt="Perfume  1" className="img-fluid product-img" />
            <p>My Burberry by Burberry</p>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQyrdoURodIssn0I3J98OkKC98-wroCAVVKA&s" alt="Jewelry 2" className="img-fluid product-img" />
            <p>Miss Dior Rose N'roses Perfume By Christian Dior</p>
          </div>
          <div className="col-md-4">
            <img src="https://i.etsystatic.com/23688848/r/il/e94932/3070426662/il_570xN.3070426662_rviq.jpg" alt="Jewelry 3" className="img-fluid product-img" />
            <p>Luxury Diamond Earrings</p>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxCu6Mmvrz85BW205O35v62ShL5hup871b-g&s" alt="Jewelry 4" className="img-fluid product-img" />
            <p>Emerald Bracelet</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials container text-center my-5">
        <h2>What Our Customers Say</h2>
        <div className="row">
          <div className="col-md-4">
            <img src="image/ks.webp" alt="Customer 1" className="customer-img" />
            <p>"Absolutely stunning pieces! High quality and elegant designs."</p>
            <strong>- Kriti Sanon</strong>
          </div>
          <div className="col-md-4">
          <img src="\image\srk.webp" alt="Customer 2" className="customer-img" />
            <p>"A wonderful shopping experience. The jewelry is breathtaking!"</p>
            <strong>- Shah Rukh Khan</strong>
          </div>
          <div className="col-md-4">
          <img src="\image\as.jpeg" alt="Customer 3" className="customer-img" />
            <p>"The craftsmanship is exquisite. Love every piece I bought!"</p>
            <strong>- Anushka Sharma</strong>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;