import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './forChap.css';

function Verses() {
  const { chapterId, verseId } = useParams();  
  const apiKey = process.env.REACT_APP_GITAKEY;

  const apiurlV = `https://bhagavad-gita3.p.rapidapi.com/v2/chapters/${chapterId}/verses/${verseId}/`;

  const [verse, setVerse] = useState({});

  useEffect(() => {
    fetch(apiurlV, {
      headers: {
        "x-rapidapi-host": "bhagavad-gita3.p.rapidapi.com",
        "x-rapidapi-key": apiKey
      }
    })
      .then(res => res.json())
      .then(res => setVerse(res))
  }, [apiurlV, apiKey]);

  return (
    <div className="container">
      <div className="verse1">
        <div key={verse.id}>
          <h2 style={{ textAlign: "center", fontWeight: "800", fontSize: "40px", marginTop:"90px"}}>
            BG {chapterId}.{verse.verse_number}
          </h2>

          <h5 style={{ color: "rgb(228,148,0)", textAlign: "center", marginTop: "30px", fontSize: "37px" }}>
            {verse.text}
          </h5>
          <p style={{ textAlign: "center", marginTop: "60px",marginBottom: "60px", fontSize: "19px" }}>
            {verse.word_meanings}
          </p>
          <p className="bordertop1"></p>

          <h2 style={{ textAlign: "center", fontWeight: "800", marginTop: "60px", fontSize: "40px" }}>
            Translation
          </h2>
          <p style={{ textAlign: "center", marginTop: "20px",marginBottom: "40px", fontSize: "19px" }}>{verse.translations && verse.translations[0]?.description}</p>

          
        </div>
      </div>
    </div>
  );
}

export default Verses;

