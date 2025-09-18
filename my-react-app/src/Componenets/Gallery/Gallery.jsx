// import React from 'react';
import "./Gallery.css";

import img1 from "../../assets/gallery_1.jpg"
import img2 from "../../assets/gallery_2.jpg"
import img3 from "../../assets/gallery_3.jpg"
import img4 from "../../assets/gallery_4.jpg"
import img5 from "../../assets/gallery_5.jpg"
import img6 from "../../assets/gallery_6.jpg"
function Gallery () {
  return (
    <section class="gallery" id="gallery">
    <h2 class="section_title">Gallery</h2>
    <div class="section_container">
      <div class="gallery_container">
        <div class="gallery_items">
          <img src={img1} alt="Gallery Image" />
        </div>
        <div class="gallery_items">
          <img src={img2} alt="Gallery Image" />
        </div>
        <div class="gallery_items">
          <img src={img3} alt="Gallery Image" />
        </div>
        <div class="gallery_items">
          <img src={img4} alt="Gallery Image" />
        </div>
        <div class="gallery_items">
          <img src={img5} alt="Gallery Image" />
        </div>
        <div class="gallery_items">
          <img src={img6} alt="Gallery Image" />
        </div>
      </div>
    </div>
  </section>
  );
};

export default Gallery;
