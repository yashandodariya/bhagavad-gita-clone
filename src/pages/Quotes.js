import React from 'react'
import './all_page.css';
import Quotes_img from '../images/Quotes_img.webp'
import Quotes_img_2 from '../images/Quotes_img_2.png'
import Quotes_img_3 from '../images/Quotes_img_3.png'
import Quotes_img_4 from '../images/Quotes_img_4.png'



function Quotes() {
  return (
   <>
    <div className="img">
    <img src={Quotes_img} height="450px" width="1310px"/>
    <div className="topBannerCls">
      <span>
        <h1 className="text-white">Bhagavad Gita Quotes By</h1>
      </span>
      <span>
        <h1 className="text-white">Lord Krishna</h1>
      </span>
    </div>
  </div>

  <div id="carouselExample" className="carousel slide carouselS">
    <div className="carousel-inner">
      <div className="carousel-item active">
        <img src={Quotes_img_2} className="d-block w-75" alt="..."/>
      </div>
      <div className="carousel-item">
        <img src={Quotes_img_3} className="d-block w-75" alt="..."/>
      </div>
      <div className="carousel-item">
        <img src={Quotes_img_4} className="d-block w-75" alt="..."/>
      </div>
    </div>
    <button className="carousel-control-prev " type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
      <span className="carousel-control-prev-icon" aria-hidden="true"></span>
      <span className="visually-hidden">Previous</span>
    </button>
    <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
      <span className="carousel-control-next-icon" aria-hidden="true"></span>
      <span className="visually-hidden">Next</span>
    </button>
  </div>
   </>
  )
}

export default Quotes