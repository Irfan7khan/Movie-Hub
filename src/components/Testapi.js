import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from './Hero';

const Testapi = ({ movieMyInput }) => {
  const [Rdata, setRdata] = useState([]);
  const api_key = "ceb65d92";

  useEffect(() => {
    if (movieMyInput.trim()) {
      const movieSearch = async () => {
        let rec = await fetch(`https://www.omdbapi.com/?s=${movieMyInput}&apikey=${api_key}`);
        let pro = await rec.json();
        if (pro.Response === "True") {
          setRdata(pro.Search);
        } else {
          setRdata([]);
        }
      };

      movieSearch();
    } else {
      setRdata([]);
    }
  }, [movieMyInput, api_key]);

  if (!movieMyInput.trim()) {
    return <Hero />;
  }

  return (
    <div style={{ padding: "2rem" }}>
      <div className="m-con" style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "2rem",
        flexWrap: "wrap",
        marginTop: "2rem",
        padding: "1rem"
      }}>
        {Rdata.length > 0 ? (
          Rdata.map((movies, index) => (
            <div key={index} style={{
              width: "300px",
              border: "1px solid gray",
              borderRadius: "10px",
              overflow: "hidden",
              textAlign: "center",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
            }}>
              <Link to={`/movies/${movies.imdbID}`}>
                <img
                  src={movies.Poster !== "N/A" ? movies.Poster : "https://via.placeholder.com/300x400?text=No+Image"}
                  alt={movies.Title}
                  style={{ width: "100%", height: "400px", objectFit: "cover" }}
                />
              </Link>
              <h3 style={{ padding: "0.5rem" }}>{movies.Title}</h3>
            </div>
          ))
        ) : (
          <h2 style={{ fontSize: "1.5rem", color: "gray" }}>Loading or no results found...</h2>
        )}
      </div>
    </div>
  );
};

export default Testapi;
