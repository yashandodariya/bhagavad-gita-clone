import React from 'react'
import { Link,useParams} from 'react-router-dom'
import { useState,useEffect, } from 'react';
import './all_page.css';
import Home_page from '../images/Home_page.webp'



function Home() {
    // const apiKey = process.env.REACT_APP_GITAKEY;
    //   console.log(apiKey)
    // const apiUrl = "https://bhagavad-gita3.p.rapidapi.com/v2/chapters/?skip=0&limit=18";
    // const [Chapter,setChapter]=useState([]);
    //   useEffect(()=>{
    //   fetch(apiUrl,{
    //   headers:{
    //     "x-rapidapi-host": "bhagavad-gita3.p.rapidapi.com",
    //     "x-rapidapi-key": apiKey
    //   }
    //   }).then(res=>res.json()).then(res=>setChapter(res))
    //  },[])
   
  return (

    <>
    
  <div className="img">
    <img src={Home_page} height="450px" width="1310px"/>
    <div className="topBannerCls">
      <span>
        <h1 className="text-white">Experience the Gita</h1>
      </span>
      <span>
        <h1 className="text-lead-text">Anywhere, Anytime</h1>
      </span>
      <button type="button" className="btn btn-light mt-5" style={{height: "50px", width: "120px"}}>Read now</button>
    </div>
  </div>
  <div className="box1">
    <span className="fw-bold px-4 " style={{color:"rgb(228, 148, 0) "}}>
      <h5 className="ms-4">Verse of the day-BG 5.22</h5>
    </span>
    <p className="lead p-1 ms-2" style={{color: "gray", fontWeight: "500"}}>The enjoyments that arise from contact are only
      sources of pain, for they have a beginning and an end, O Arjuna; the wise do not rejoice in them.</p>
    <button type="button" className="btn btn-light" style={{fontWeight: "800"}}>SEE MORE</button>
  </div>
  <div className="box2">
    <h1 className="p-2">Have the Shloka of the Day delivered to your <br/>inbox each morning</h1>
    <form className="row" style={{marginTop: "40px", marginLeft: "330px"}}>
      <div className="col-auto">
        <label for="inputName" className="visually-hidden"></label>
        <input type="text" className="form-control" id="inputName" placeholder="Enter Your Name"/>
      </div>
      <div className="col-auto">
        <label for="inputEmail" className="visually-hidden"></label>
        <input type="text" className="form-control" id="inputEmail" placeholder="Enter Your Email"/>
      </div>
      <div className="col-auto">
        <button
          style={{backgroundColor:"rgb(255, 170, 12)", borderRadius:" 5px", height: "37px" ,width:" 100px", border:" none"}}>Subscribe</button>
      </div>
    </form>
  </div>

  {/* <div className="container">
    <h2 style={{fontWeight: "700", marginTop: "20px"}}>chapters</h2>
    <div className="row" style={{marginTop: "30px"}}>
       {Array.isArray(Chapter)&&
      Chapter.map((c)=>(
        <>
        <div className="col-6">
        <div className="boxcard mt-4">
          <h5 className="fw-bold ms-4 py-1 " style={{color:" rgb(228, 148, 0) "}}>chapter {c.id}</h5>
          <h4 className="fw-bold ms-4">{c.name_translated}</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500",whiteSpace:"pre-line"}}>{c.chapter_summary}</p>
          <div className="ms-4">
            <i className="bi bi-list "><span className="fw-bold ms-2">{ c.verses_count} verses</span></i>
          </div>
        </div>
        </div>
        </>
      ))
      } 
      
      </div>
      </div> */}/
        <div className="container">
    <h2 style={{fontWeight: "700", marginTop: "20px"}}>chapters</h2>
    <div className="row" style={{marginTop: "30px"}}>
      <div className="col-6">
        <Link to="/gita/chapter/1" className='text-decoration-none'>
           <div className="boxcard">
          <h5 className="fw-bold ms-4 py-1 "  style={{color:" rgb(228, 148, 0) "}} >chapter 1</h5>
          <h4 className="fw-bold ms-4 text-dark">Arjuna Visada Yoga</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500"}}>The first chapter of the Bhagavad Gita - "Arjuna
            Vishada Yoga" introduces the setup, the setting, the characters and the circumstances that led to the epic
            battle of Mahabharata, fought between the Pandavas and the Kauravas. It outlines the reasons that led to the
            revelation o...</p>
          <div className="ms-4">
            <i className="bi bi-list text-dark"><span className="fw-bold ms-2">47 verses</span></i>
          </div>
        </div>
        </Link>
       <Link to="/gita/chapter/3" className='text-decoration-none'>
        <div className="boxcard mt-4">
          <h5 className="fw-bold ms-4 py-1 " style={{color:" rgb(228, 148, 0) "}}>chapter 3</h5>
          <h4 className="fw-bold ms-4 text-dark">Karma Yoga</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500"}}>The third chapter of the Bhagavad Gita is "Karma Yoga"
            or the "Path of Selfless Service". Here Lord Krishna emphasizes the importance of karma in life. He reveals
            that it is important for every human being to engage in some sort of activity in this material world.
            Further, he...</p>
          <div className="ms-4">
            <i className="bi bi-list text-dark"><span className="fw-bold ms-2">43 verses</span></i>
          </div>
        </div>
        </Link>
        <Link to="/gita/chapter/5" className='text-decoration-none'>
        <div className="boxcard mt-4">
          <h5 className="fw-bold ms-4 py-1 "  style={{color:" rgb(228, 148, 0) "}}>chapter 5</h5>
          <h4 className="fw-bold ms-4 text-dark">Karma Sanyasa Yoga</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500"}}>The fifth chapter of the Bhagavad Gita is "Karma
            Sanyasa Yoga". In this chapter, Krishna compares the paths of renunciation in actions (Karma Sanyas) and
            actions with detachment (Karma Yoga) and explains that both are means to reach the same goal and we can
            choose either. A wi...</p>
          <div className="ms-4">
            <i className="bi bi-list text-dark"><span className="fw-bold ms-2">29 verses</span></i>
          </div>
        </div>
        </Link>
        <Link to="/gita/chapter/7" className='text-decoration-none'>
        <div className="boxcard mt-4">
          <h5 className="fw-bold ms-4 py-1" style={{color:" rgb(228, 148, 0) "}}>chapter 7</h5>
          <h4 className="fw-bold ms-4 text-dark">Gyaan Vigyana Yoga</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500"}}>The seventh chapter of the Bhagavad Gita is "Gyaan
            Vigyana Yoga ". In this chapter, Krishna reveals that he is the Supreme Truth, the principal cause and the
            sustaining force of everything. He reveals his illusionary energy in this material world called Maya, which
            is very dif...</p>
          <div className="ms-4">
            <i className="bi bi-list text-dark"><span className="fw-bold ms-2">30 verses</span></i>
          </div>
        </div>
        </Link>
        <Link to="/gita/chapter/9" className='text-decoration-none'>
        <div className="boxcard mt-4">
          <h5 className="fw-bold ms-4 py-1 "  style={{color:" rgb(228, 148, 0) "}}>chapter 9</h5>
          <h4 className="fw-bold ms-4 text-dark">Raja Vidya Yoga</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500"}}>The ninth chapter of the Bhagavad Gita is "Raja Vidya
            Yoga". In this chapter, Krishna explains that He is Supreme and how this material existence is created,
            maintained and destroyed by His Yogmaya and all beings come and go under his supervision. He reveals the
            Role and the I...</p>
          <div className="ms-4">
            <i className="bi bi-list text-dark"><span className="fw-bold ms-2">34 verses</span></i>
          </div>
        </div>
        </Link>
        <Link to="/gita/chapter/11" className='text-decoration-none'>
        <div className="boxcard mt-4">
          <h5 className="fw-bold ms-4 py-1 "  style={{color:" rgb(228, 148, 0) "}}>chapter 11</h5>
          <h4 className="fw-bold ms-4 text-dark">Vishwaroopa Darshana Yoga</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500"}}>The eleventh chapter of the Bhagavad Gita is
            "Vishwaroopa Darshana Yoga". In this chapter, Arjuna requests Krishna to reveal His Universal Cosmic Form
            that encompasses all the universes, the entire existence. Arjuna is granted divine vision to be able to see
            the entirety of cr...</p>
          <div className="ms-4">
            <i className="bi bi-list text-dark"><span className="fw-bold ms-2">55 verses</span></i>
          </div>
        </div>
        </Link>
        <Link to="/gita/chapter/13" className='text-decoration-none'>
        <div className="boxcard mt-4">
          <h5 className="fw-bold ms-4 py-1 "  style={{color:" rgb(228, 148, 0) "}}>chapter 13</h5>
          <h4 className="fw-bold ms-4 text-dark">Ksetra Ksetrajna Vibhaaga Yoga</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500"}}>The thirteenth chapter of the Bhagavad Gita is "Ksetra
            Ksetrajna Vibhaaga Yoga". The word "kshetra" means "the field", and the "kshetrajna" means "the knower of
            the field". We can think of our material body as the field and our immortal soul as the knower of the field.
            In this...</p>
          <div className="ms-4">
            <i className="bi bi-list text-dark"><span className="fw-bold ms-2">35 verses</span></i>
          </div>
        </div>
        </Link>
        <Link to="/gita/chapter/15" className='text-decoration-none'>
        <div className="boxcard mt-4">
          <h5 className="fw-bold ms-4 py-1 "  style={{color:" rgb(228, 148, 0) "}}>chapter 15</h5>
          <h4 className="fw-bold ms-4 text-dark">Purushottama Yoga</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500"}}>The fifteenth chapter of the Bhagavad Gita is
            "divPurushottama Yoga". In Sanskrit, Purusha means the "All-pervading God", and Purushottam means the timeless
            & transcendental aspect of God. Krishna reveals that the purpose of this Transcendental knowledge of the God
            is to d...</p>
          <div className="ms-4">
            <i className="bi bi-list text-dark"><span className="fw-bold ms-2">20 verses</span></i>
          </div>
        </div>
        </Link>
        <Link to="/gita/chapter/17" className='text-decoration-none'>
        <div className="boxcard mt-4">
          <h5 className="fw-bold ms-4 py-1 "  style={{color:" rgb(228, 148, 0) "}}>chapter 17</h5>
          <h4 className="fw-bold ms-4 text-dark">Sraddhatraya Vibhaga Yoga</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500"}}>The seventeenth chapter of the Bhagavad Gita is
            "Sraddhatraya Vibhaga Yoga". In this chapter, Krishna describes the three types of faith corresponding to
            the three modes of the material nature. Lord Krishna further reveals that it is the nature of faith that
            determines the qua...</p>
          <div className="ms-4">
            <i className="bi bi-list text-dark"><span className="fw-bold ms-2">28 verses</span></i>
          </div>
        </div>
        </Link>
      </div>
      
      <div className="col">
        <Link to="/gita/chapter/2" className='text-decoration-none'>
        <div className="boxcard">
          <h5 className="fw-bold ms-4 py-1 "  style={{color:" rgb(228, 148, 0) "}}>chapter 2</h5>
          <h4 className="fw-bold ms-4 text-dark">Sankhya Yoga</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500"}}>The second chapter of the Bhagavad Gita is "Sankhya
            Yoga". This is the most important chapter of the Bhagavad Gita as Lord Krishna condenses the teachings of
            the entire Gita in this chapter. This chapter is the essence of the entire Gita. "Sankhya Yoga" can be
            categorized int...</p>
          <div className="ms-4">
            <i className="bi bi-list text-dark"><span className="fw-bold ms-2">72 verses</span></i>
          </div>
        </div>
        </Link>
        <Link to="/gita/chapter/4" className='text-decoration-none'>
        <div className="boxcard mt-4">
          <h5 className="fw-bold ms-4 py-1 " style={{color:" rgb(228, 148, 0) "}}>chapter 4</h5>
          <h4 className="fw-bold ms-4 text-dark">Jnana Karma Sanyasa Yoga</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500"}}>The fourth chapter of the Bhagavad Gita is "Jnana Karma
            Sanyasa Yoga". In this chapter, Krishna glorifies the Karma Yoga and imparts the Transcendental Knowledge
            (the knowledge of the soul and the Ultimate Truth) to Arjuna. He reveals the reason behind his appearance in
            this m...</p>
          <div className="ms-4">
            <i className="bi bi-list text-dark"><span className="fw-bold ms-2">42 verses</span></i>
          </div>
        </div>
        </Link>
        <Link to="/gita/chapter/6" className='text-decoration-none'>
        <div className="boxcard mt-4">
          <h5 className="fw-bold ms-4 py-1 "  style={{color:" rgb(228, 148, 0) "}}>chapter 6</h5>
          <h4 className="fw-bold ms-4 text-dark">Dhyana Yoga</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500"}}>The sixth chapter of the Bhagavad Gita is "Dhyana
            Yoga". In this chapter, Krishna reveals the "Yoga of Meditation" and how to practise this Yoga. He discusses
            the role of action in preparing for Meditation, how performing duties in devotion purifies one's mind and
            heightens on...</p>
          <div className="ms-4">
            <i className="bi bi-list text-dark"><span className="fw-bold ms-2">47 verses</span></i>
          </div>
        </div>
        </Link>
        <Link to="/gita/chapter/8" className='text-decoration-none'>
        <div className="boxcard mt-4">
          <h5 className="fw-bold ms-4 py-1 " style={{color:" rgb(228, 148, 0) "}}>chapter 8</h5>
          <h4 className="fw-bold ms-4 text-dark">Akshara Brahma Yoga</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500"}}>The eighth chapter of the Bhagavad Gita is "Akshara
            Brahma Yoga". In this chapter, Krishna reveals the importance of the last thought before death. If we can
            remember Krishna at the time of death, we will certainly attain him. Thus, it is very important to be in
            constant aware...</p>
          <div className="ms-4">
            <i className="bi bi-list text-dark"><span className="fw-bold ms-2">28 verses</span></i>
          </div>
        </div>
        </Link>
        <Link to="/gita/chapter/10" className='text-decoration-none'>
        <div className="boxcard mt-4">
          <h5 className="fw-bold ms-4 py-1 "  style={{color:" rgb(228, 148, 0) "}}>chapter 10</h5>
          <h4 className="fw-bold ms-4 text-dark">Vibhooti Yoga</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500"}}>The tenth chapter of the Bhagavad Gita is "Vibhooti
            Yoga". In this chapter, Krishna reveals Himself as the cause of all causes. He describes His various
            manifestations and opulences in order to increase Arjuna's Bhakti. Arjuna is fully convinced of Lord's
            paramount position an...</p>
          <div className="ms-4">
            <i className="bi bi-list text-dark"><span className="fw-bold ms-2">42 verses</span></i>
          </div>
        </div>
        </Link>
        <Link to="/gita/chapter/12" className='text-decoration-none'>
        <div className="boxcard mt-4">
          <h5 className="fw-bold ms-4 py-1 "  style={{color:" rgb(228, 148, 0) "}}>chapter 12</h5>
          <h4 className="fw-bold ms-4 text-dark">Bhakti Yoga</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500"}}>The twelfth chapter of the Bhagavad Gita is "Bhakti
            Yoga". In this chapter, Krishna emphasizes the superiority of Bhakti Yoga (the path of devotion) over all
            other types of spiritual disciplines and reveals various aspects of devotion. He further explains that the
            devotees who...</p>
          <div className="ms-4">
            <i className="bi bi-list text-dark"><span className="fw-bold ms-2">20 verses</span></i>
          </div>
        </div>
        </Link>
        <Link to="/gita/chapter/14" className='text-decoration-none'>
        <div className="boxcard mt-4">
          <h5 className="fw-bold ms-4 py-1 "  style={{color:" rgb(228, 148, 0) "}}>chapter 14</h5>
          <h4 className="fw-bold ms-4 text-dark">Gunatraya Vibhaga Yoga</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500"}}>The fourteenth chapter of the Bhagavad Gita is
            "Gunatraya Vibhaga Yoga". In this chapter, Krishna reveals the three gunas (modes) of the material nature -
            goodness, passion and ignorance which everything in the material existence is influenced by. He further
            explains the essen...</p>
          <div className="ms-4">
            <i className="bi bi-list text-dark"><span className="fw-bold ms-2">27 verses</span></i>
          </div>
        </div>
        </Link>
        <Link to="/gita/chapter/16" className='text-decoration-none'>
        <div className="boxcard mt-4">
          <h5 className="fw-bold ms-4 py-1 "  style={{color:" rgb(228, 148, 0) "}}>chapter 16</h5>
          <h4 className="fw-bold ms-4 text-dark">Daivasura Sampad Vibhaga Yoga</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500"}}>The sixteenth chapter of the Bhagavad Gita is
            "Daivasura Sampad Vibhaga Yoga". In this chapter, Krishna describes explicitly the two kinds of natures
            among human beings - divine and demoniac. Those who possess demonaic qualities associate themselves with the
            modes of passion a...</p>
          <div className="ms-4">
            <i className="bi bi-list text-dark"><span className="fw-bold ms-2">24 verses</span></i>
          </div>
        </div>
        </Link>
        <Link to="/gita/chapter/18" className='text-decoration-none'>
        <div className="boxcard mt-4">
          <h5 className="fw-bold ms-4 py-1 "  style={{color:" rgb(228, 148, 0) "}}>chapter 18</h5>
          <h4 className="fw-bold ms-4 text-dark">Moksha Sanyaas Yoga</h4>
          <p className="ms-4" style={{color: "gray", fontWeight: "500"}}>The eighteenth chapter of the Bhagavad Gita is "Moksha
            Sanyas Yoga". Arjuna requests the Lord to explain the difference between the two types of renunciations -
            sanyaas(renunciation of actions) and tyaag(renunciation of desires). Krishna explains that a sanyaasi is one
            who aba...</p>
          <div className="ms-4">
            <i className="bi bi-list text-dark"><span className="fw-bold ms-2">78 verses</span></i>
          </div>
        </div>
        </Link>
      </div>
    </div>
  </div>

    </>
  )
}

export default Home