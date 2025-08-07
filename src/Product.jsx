import React from 'react'
import Headers from './Headers'
import Footer from './Footer'

function Product() {
    return (
        <div>
              <Headers/>
              {/* Product Section */}

         <section className="page-section my-5">
  <div className="container">
    <div className="product-item">
      <div className="product-item-title d-flex">
        <div className="bg-faded p-5 d-flex ms-auto rounded">
          <h2 className="section-heading mb-0">
            <span className="section-heading-upper">Blended to Perfection</span>
            <span className="section-heading-lower">Coffees &amp; Teas</span>
          </h2>
        </div>
      </div>
      <img className="product-item-img mx-auto d-flex rounded img-fluid mb-3 mb-lg-0" src={require('./img/img4.jpg')} alt="..." />
      <div className="product-item-description d-flex me-auto">
        <div className="bg-faded p-5 rounded"><p className="mb-0">We take pride in our work, and it shows. Every time you order a beverage from us, we guarantee that it will be an experience worth having. Whether it's our world famous Venezuelan Cappuccino, a refreshing iced herbal tea, or something as simple as a cup of speciality sourced black coffee, you will be coming back for more.</p></div>
      </div>
    </div>
  </div>
</section>


<section className="page-section">
  <div className="container">
    <div className="product-item">
      <div className="product-item-title d-flex">
        <div className="bg-faded p-5 d-flex me-auto rounded">
          <h2 className="section-heading mb-0">
            <span className="section-heading-upper">Delicious Treats, Good Eats</span>
            <span className="section-heading-lower">Bakery &amp; Kitchen</span>
          </h2>
        </div>
      </div>
      <img className="product-item-img mx-auto d-flex rounded img-fluid mb-3 mb-lg-0" src={require('./img/img5.jpg')} alt="..." />
      <div className="product-item-description d-flex ms-auto">
        <div className="bg-faded p-5 rounded"><p className="mb-0">Our seasonal menu features delicious snacks, baked goods, and even full meals perfect for breakfast or lunchtime. We source our ingredients from local, oragnic farms whenever possible, alongside premium vendors for specialty goods.</p></div>
      </div>
    </div>
  </div>
</section>


<section className="page-section my-5">
  <div className="container">
    <div className="product-item">
      <div className="product-item-title d-flex">
        <div className="bg-faded p-5 d-flex ms-auto rounded">
          <h2 className="section-heading mb-0">
            <span className="section-heading-upper">From Around the World</span>
            <span className="section-heading-lower">Bulk Speciality Blends</span>
          </h2>
        </div>
      </div>
      <img className="product-item-img mx-auto d-flex rounded img-fluid mb-3 mb-lg-0" src={require('./img/img6.jpg')} alt="..." />
      <div className="product-item-description d-flex me-auto">
        <div className="bg-faded p-5 rounded"><p className="mb-0">Travelling the world for the very best quality coffee is something take pride in. When you visit us, you'll always find new blends from around the world, mainly from regions in Central and South America. We sell our blends in smaller to large bulk quantities. Please visit us in person for more details.</p></div>
      </div>
    </div>
  </div>
</section>

              {/* <Footer/> */}

              <Footer
        aboutText="Fresh beans. Cozy vibes. Toroni is your coffee destination."
        locationName="Ahmedabad, India"
        mapLink="https://maps.app.goo.gl/V3KumFsVcdgX8ZkH6"
        phone="+1 234 567 890"
        email="info@toronicoffee.com"
        instagram="https://instagram.com/toronicoffee"
        whatsapp="https://wa.me/919876543210"
        facebook="https://facebook.com/toronicoffee"
        brandName="Toroni Coffee"
        year={2025}
      />
        </div>
    )
}

export default Product

