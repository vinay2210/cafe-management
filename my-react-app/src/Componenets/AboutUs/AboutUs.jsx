import "./AboutUs.css";
import img1 from "../../assets/about_coffee.png"

function AboutUs  () {
  
  return (
    <section class="about_us" id="about">
      <div class="section_container">
        <div class="about_container">
          <div class="text_section">
            <h2 class="section_title">About Us</h2>
            <p>
              We at Coffee House, located in Chennai,TamilNadu, are one of the
              favorite hangouts for coffee and conversations. Our goal is to
              offer the best experience to our guests, ensuring an authentic
              coffee drinking experience in a warm, friendly, and relaxed
              environment. We aim to bring a sense of relaxation to the city
              with our cozy space, complete with comfortable couches to lounge
              in while you enjoy your coffee.
            </p>
          </div>

          <div class="image_section">
            <img src={img1} alt="coffee" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
