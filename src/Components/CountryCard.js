import React from "react";

function CountryCard({ country }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "10px",
        width: "200px",
        textAlign: "center"
      }}
    >
      <img
        src={country.flags.png}
        alt={country.name.common}
        style={{ width: "100%", height: "120px", objectFit: "cover" }}
      />
      <h3>{country.name.common}</h3>
      <p>🌍 {country.region}</p>
      <p>👥 {country.population.toLocaleString()}</p>
      <p>🏙 {country.capital}</p>
    </div>
  );
}

export default CountryCard;