import React from "react";
import CountryList from "./Components/CountryList";

function App() {
  const countries = [
    {
      name: { common: "Philippines" },
      region: "Asia",
      population: 113000000,
      capital: "Manila",
      flags: { png: "https://flagcdn.com/w320/ph.png" }
    },
    {
      name: { common: "Japan" },
      region: "Asia",
      population: 125800000,
      capital: "Tokyo",
      flags: { png: "https://flagcdn.com/w320/jp.png" }
    },
    {
      name: { common: "United States" },
      region: "Americas",
      population: 331000000,
      capital: "Washington, D.C.",
      flags: { png: "https://flagcdn.com/w320/us.png" }
    },
    {
      name: { common: "Canada" },
      region: "Americas",
      population: 38000000,
      capital: "Ottawa",
      flags: { png: "https://flagcdn.com/w320/ca.png" }
    },
    {
      name: { common: "Germany" },
      region: "Europe",
      population: 83000000,
      capital: "Berlin",
      flags: { png: "https://flagcdn.com/w320/de.png" }
    },
    {
      name: { common: "France" },
      region: "Europe",
      population: 67000000,
      capital: "Paris",
      flags: { png: "https://flagcdn.com/w320/fr.png" }
    },
    {
      name: { common: "Brazil" },
      region: "Americas",
      population: 214000000,
      capital: "Brasília",
      flags: { png: "https://flagcdn.com/w320/br.png" }
    },
    {
      name: { common: "India" },
      region: "Asia",
      population: 1400000000,
      capital: "New Delhi",
      flags: { png: "https://flagcdn.com/w320/in.png" }
    },
    {
      name: { common: "Australia" },
      region: "Oceania",
      population: 26000000,
      capital: "Canberra",
      flags: { png: "https://flagcdn.com/w320/au.png" }
    },
    {
      name: { common: "South Africa" },
      region: "Africa",
      population: 60000000,
      capital: "Pretoria",
      flags: { png: "https://flagcdn.com/w320/za.png" }
    }
  ];

  return (
    <div>
      <h1>My 10 Countries</h1>
      <CountryList countries={countries} />
    </div>
  );
}

export default App;