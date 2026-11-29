"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const regions = [
  { label: "Africa", value: "Africa" },
  { label: "America", value: "Americas" },
  { label: "Asia", value: "Asia" },
  { label: "Europe", value: "Europe" },
  { label: "Oceania", value: "Oceania" },
];

export default function CountryExplorer({ countries }) {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");
  const [regionOpen, setRegionOpen] = useState(false);

  const visibleCountries = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return countries.filter((country) => {
      const matchesName = country.name.common
        .toLowerCase()
        .includes(normalizedSearch);
      const matchesRegion = !region || country.region === region;
      return matchesName && matchesRegion;
    });
  }, [countries, region, search]);

  return (
    <main className="content">
      <div className="search-filter">
        <div className="search">
          <i className="fa fa-search" aria-hidden="true"></i>
          <input
            type="search"
            placeholder="Search for a country..."
            aria-label="Search for a country"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <div className="filter">
          <div className="Region">
            <button
              type="button"
              onClick={() => setRegionOpen((open) => !open)}
              className="choose-Region"
              aria-expanded={regionOpen}
            >
              <span className="region-label">
                {region || "Filter by Region"}
              </span>
              <i
                className={`fa-solid fa-angle-${regionOpen ? "up" : "down"}`}
                aria-hidden="true"
              ></i>
            </button>
            <ul className={regionOpen ? "open" : ""}>
              {regions.map((item) => (
                <li key={item.value}>
                  <button
                    type="button"
                    onClick={() => {
                      setRegion(item.value);
                      setRegionOpen(false);
                    }}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setRegion("");
                    setRegionOpen(false);
                  }}
                >
                  All
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="num-countries">
        <h3>{visibleCountries.length} countries found</h3>
      </div>
      <div className="countries">
        {visibleCountries.map((country) => (
          <Link
            href={`/${encodeURIComponent(country.name.common)}`}
            key={country.cca3}
            className="country"
          >
            <img
              src={country.flags.png}
              alt={country.flags.alt || `Flag of ${country.name.common}`}
            />
            <div className="text">
              <h3 className="name">{country.name.common}</h3>
              <span className="population">
                Population:{" "}
                <span>{country.population.toLocaleString()}</span>
              </span>
              <span className="region">
                Region: <span>{country.region}</span>
              </span>
              <span className="capital">
                Capital: <span>{country.capital.join(", ")}</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
