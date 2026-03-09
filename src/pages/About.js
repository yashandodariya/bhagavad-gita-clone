import React from 'react'
import './all_page.css';
import Quotes_img from '../images/Quotes_img.webp'


function About() {
  return (
    <>
  
      <div className="img">
    <img src={Quotes_img} height="450px" width="1310px"/>
    <div className="topBannerCls">
      <span>
        <h1 className="text-white">ABOUT BHAGWAT GITA</h1>
      </span>
    </div>
  </div>

  <div className="container">
    <p className="texts1">Bhagavad Gita, also known as the Gita - "The Song of The Lord" is a practical guide to one's life
      that guides<br/> one to re-organise their life, achieve inner peace and approach the Supreme Lord (the Ultimate
      Reality). It is a<br/> 700-verse text in Sanskrit which comprises chapters 23 through 40 in the Bhishma-Parva
      section of the<br/> Mahabharata.</p>
    <p className="texts2">The Bhagavad Gita is a dialogue between Arjuna, a supernaturally gifted warrior and his guide and
      charioteer<br/> Lord Krishna on the battlefield of Kurukshetra. As both armies stand ready for the battle, the
      mighty warrior<br/> Arjuna, on observing the warriors on both sides becomes overwhelmed with grief and compassion
      due to the<br/> fear of losing his relatives and friends and the consequent sins attributed to killing his own
      relatives. So, he<br/> surrenders to Lord Krishna, seeking a solution. Thus, follows the wisdom of the Bhagavad
      Gita. Over 18<br/> chapters, Gita packs an intense analysis of life, emotions and ambitions, discussion of various
      types of yoga,<br/> including Jnana, Bhakti, Karma and Raja, the difference between Self and the material body as
      well as the<br/> revelation of the Ultimate Purpose of Life.</p>
  </div>
    </>
  )
}

export default About