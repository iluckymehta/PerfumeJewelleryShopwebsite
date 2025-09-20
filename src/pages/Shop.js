import React from "react";
import "../Style/shop.css";

function Shop() {
  return (
    <div className="shop container">
      <h1 className="text-center my-4">Shop our brand new Perfume Collections</h1>
      
      {/* Product Listings */}
      <div className="row">
        {/* Product 1 */}
        <div className="col-md-4">
          <div className="product-card">
            <img src="https://www.ogbeauty.in/cdn/shop/files/OGPerfume_Pristine_1.jpg?v=1706684755" alt="Perfume 1" className="img-fluid product-img" />
            
            <h4>OG BEAUTY LUXURY Pristine Long Lasting Eau De Parfum(50-75 ML)</h4>
            <p className="price">Rs.7900</p>
            
            <a href="/product/1" className="btn btn-primary">Shop Now</a>
          </div>
        </div>
        
        {/* Product 2 */}
        <div className="col-md-4">
          <div className="product-card">
            <img src="https://scentira.in/cdn/shop/files/Chanel_Coco_Mademoiselle_Intense_edp_cc018264-97c1-4156-9ce8-3585efe964da.png?v=1715354679" alt="Perfume 2" className="img-fluid product-img" />
            <h4>Chanel Coco Madamoiselle Eau De Parfum Intense</h4>
            <p className="price">Rs.17,500</p>
            
            <a href="/product/2" className="btn btn-primary">Shop Now</a>
          </div>
        </div>
        
        {/* Product 3 */}
        <div className="col-md-4">
          <div className="product-card">
            <img src="https://img.tatacliq.com/images/i8/658Wx734H/MP000000013167030_658Wx734H_202209081109021.jpeg" alt="Perfume 3" className="img-fluid product-img" />
            <h4>Carolina Herrera
            Good Girl Eau De Parfum 30 ml</h4>
            <p className="price">Rs.5600</p>
            
            <a href="/product/3" className="btn btn-primary">Shop Now</a>
          </div>
        </div>
        
        {/* Product 4 */}
        <div className="col-md-4">
          <div className="product-card">
            <img src="https://img.tatacliq.com/images/i17//658Wx734H/MP000000022042228_658Wx734H_202404251727201.jpeg" alt="Perfume 4" className="img-fluid product-img" />
            <h4>Jean Paul Gaultier
            Divine Eau de Parfum for Women - 100 ml</h4>
            <p className="price">Rs.9000</p>
            
            <a href="/product/4" className="btn btn-primary">Shop Now</a>
          </div>
        </div>
        
        {/* Product 5 */}
        <div className="col-md-4">
          <div className="product-card">
            <img src="https://scentira.in/cdn/shop/files/Yves_Saint_Laurnt_Libre_edp_511eaee5-1861-48ce-9cbb-7d21e7af858a.png?crop=center&height=1200&v=1715360567&width=1200" alt="Perfume 5" className="img-fluid product-img" />
            <h4>Yves Saint Laurent Libre Eau De Parfum</h4>
            <p className="price">Rs.9,400</p>
            
            <a href="/product/5" className="btn btn-primary">Shop Now </a>
          </div>
        </div>
        
        {/* Product 6 */}
        <div className="col-md-4">
          <div className="product-card">
            <img src="https://ssbimages.ssbeauty.in/pub/media/catalog/product/images/S16GC82925127OR/S16GC82925127OR_base.jpg" alt="Perfume 6" className="img-fluid product-img" />
            <h4>Gucci Bamboo Eau de Parfum for Her - 75 ml</h4>
            <p className="price">Rs.11,500</p>
           
            <a href="/product/6" className="btn btn-primary">Shop Now</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Shop;