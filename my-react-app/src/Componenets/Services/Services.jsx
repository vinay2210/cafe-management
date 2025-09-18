// import React from 'react';
import "./Services.css";
import img1 from "../../assets/hot_beverages.png"
import img2 from "../../assets/cold_beverages.png"
import img3 from "../../assets/refreshment.png"
import img4 from "../../assets/special_combos.png"
import img5 from "../../assets/burger_frenchFries.png"
import img6 from "../../assets/dessert.png"
function Services ()  {
  return (
    <section class="services" id="service">
    <h2 class="section_title">Our Services</h2>
    <div class="section_container">
      <div class="service_container">
        <div class="services_items">
          <img src={img1} alt="Hot Beverages" />
          <div class="services_text">
            <h3>Hot Beverages</h3>
            <p>
              Wide range of Steaming hot coffees to make you fresh and light.
            </p>
          </div>
        </div>
        <div class="services_items">
          <img src={img2} alt="Cold Beverages" />
          <div class="services_text">
            <h3>Cold Beverages</h3>
            <p>
              Creamy and frothy cold coffee to make you feel cool from inside.
            </p>
          </div>
        </div>
        <div class="services_items">
          <img src={img3} alt="Refreshment" />
          <div class="services_text">
            <h3>Refreshment</h3>
            <p>Fruit and icy refreshing drink to make you feel good.</p>
          </div>
        </div>
        <div class="services_items">
          <img src={img4} alt="Special Combos" />
          <div class="services_text">
            <h3>Special Combos</h3>
            <p>
              Now it's really easy to chose your favourite eating and drinking
              combinations.
            </p>
          </div>
        </div>
        <div class="services_items">
          <img
            src={img5}
            alt="Burger & French Fries"
          />
          <div class="services_text">
            <h3>Burger & French Fries</h3>
            <p>Yummy! Quick bites to satisfy your small size hunger.</p>
          </div>
        </div>
        <div class="services_items">
          <img src={img6} alt="Desserts" />
          <div class="services_text">
            <h3>Desserts</h3>
            <p>
              This for sure would satiate your palate and take you on a
              culinary treat.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
  );
};

export default Services;
