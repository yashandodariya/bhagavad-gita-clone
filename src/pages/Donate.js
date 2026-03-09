import React from 'react'
import './all_page.css';
import Home_page from '../images/Home_page.webp'



function Donate() {
  return (
    <>
    <div className="img">
    <img src={Home_page} height="450px" width="1310px"/>
    <div className="topBannerCls">
      <span>
        <h1 className="text-white">DONATE</h1>
      </span>
    </div>
  </div>

  <div className="container">
    <h2 className="textfsline">Support the Digital Revival of Ancient Wisdom</h2>
    <p className="texts1">Your generous support enables the Ved Vyas Foundation to offer a suite of spiritual resources
      entirely free of charge<br/> and devoid of distractions. By donating, you help us maintain and expand our
      offerings, such as the ad-free<br/> <span><a className="text-decoration-none" href="./BhagavadGita_Home.html">Bhagavad
          Gita website</a></span>,<span><a className="text-decoration-none" href="#"> mobile apps</a> </span> and 
          , ensuring that the essence of Sanatana
      Dharma<br/> reaches the hands and hearts of seekers around the world without any barriers.</p>
    <p className="texts2">Our dedication is to the digitization and modern presentation of the Ramayan, Mahabharat, Vedas,
      Puranas, and<br/> other precious Indian scriptures. With your contribution, we continue to create and
      innovate—providing state-of-the-<br/>art applications for state-of-the-art spirituality, accessible to all, anytime
      and anywhere.</p>
  </div>
    </>
  )
}

export default Donate