import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import './forChap.css';

function Chapteres() {
    const { id } = useParams();
    
    const apiKey = process.env.REACT_APP_GITAKEY;
    const apiUrlC="https://bhagavad-gita3.p.rapidapi.com/v2/chapters/"+id+"/";
    const [chap, setChapter] = useState({});

    const apiurlV="https://bhagavad-gita3.p.rapidapi.com/v2/chapters/"+id+"/verses/";
    const [verses,setVerses]=useState([]);
    
    useEffect(() => {
        fetch(apiUrlC,{
            headers: {
                "x-rapidapi-host": "bhagavad-gita3.p.rapidapi.com",
                "x-rapidapi-key": apiKey
            }
        }).then(res=>res.json())
          .then(res=>setChapter(res))

          fetch(apiurlV,{
             headers: {
                "x-rapidapi-host": "bhagavad-gita3.p.rapidapi.com",
                "x-rapidapi-key": apiKey
            }
          }).then(res=>res.json())
          .then(res=>setVerses(res))
    }, [id])


    return (
        <>
            <div className="container">
               
                   <div>
                    <div className="chepter1">
                    <h5 style={{ color: " rgb(228, 148, 0)", textAlign: "center" }}>CHAPTER {chap.id}</h5>
                    <h2 style={{textAlign: "center", fontWeight: "800", marginTop: "30px"}}>{chap.name_translated}</h2>
                    <p className="texts3 mt-5">{chap.chapter_summary}</p>
                </div>
                <div className="search">
                    <hr style={{ width: "1070px", marginLeft: "150px", marginTop: "120px" }} />
                    <div className="row">
                        <div className="col-8">
                            <h5 style={{ fontWeight: "800", marginLeft: "150PX" }}>{chap.verses_count} Verses</h5>
                        </div>
                        <div className="col">
                            <div className="d-flex">
                                <button className="btn btn-outline-secondary" style={{width: "250px"}}>Go To Verse</button>
                                <div className="dropdown">
                                    <button className="btn btn-outline-secondary dropdown-toggle d-flex align-items-center gap-1" type="button"
                                        data-bs-toggle="dropdown">
                                        <i className="bi bi-sort-down"></i> Sort
                                    </button>
                                    <ul className="dropdown-menu">
                                        <li><a className="dropdown-item" href="#">Ascending</a></li>
                                        <li><a className="dropdown-item" href="#">Descending</a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <hr style={{ width: "1070px", marginLeft: "150px" }} />
                </div>
                </div>
               {
                    verses?.map((v,verseId)=>(
                         <Link className='text-decoration-none' to={`/chapter/${chap.id}/verse/${verseId+1}`}><div className='row formargin forhover'>
            <div className="col-2">
            <p className="fororenge">VERSE {verseId+1}</p>
            </div>
            <div className="col">
            <p className="texts4 text-dark">{v.text}</p>
            </div>
        </div> 
        </Link>
                    ))}
         
                <div>
                
        </div>             
            </div>
        
        </>
    )
}
    export default Chapteres