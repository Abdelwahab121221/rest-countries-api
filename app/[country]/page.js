import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../src/components/Header";
import { getCountry } from "../../src/lib/countries";

export const revalidate = 3600;

export default async function CountryPage({ params }) {
  const { country: identifier } = await params;
  const country = await getCountry(identifier);

  if (!country || country.name.common === "Israel") {
    notFound();
  }

  const nativeName =
    Object.values(country.name.nativeName).at(-1)?.common ||
    country.name.common;
  const currencies = Object.values(country.currencies)
    .map((currency) => currency.name)
    .join(", ");
  const languages = Object.values(country.languages).join(", ");

  return (
    <>
      <Header />
      <main className="Country">
        <Link href="/" className="back">
          <i className="fa-solid fa-arrow-left-long" aria-hidden="true"></i> Back
        </Link>
        <div className="country-data">
          <div className="flag">
            <img
              src={country.flags.svg || country.flags.png}
              alt={country.flags.alt || `Flag of ${country.name.common}`}
            />
          </div>
          <div className="text">
            <h1>{country.name.common}</h1>
            <div className="details">
              <div className="first">
                <span>
                  Native Name: <span>{nativeName}</span>
                </span>
                <span>
                  Population:{" "}
                  <span>{country.population.toLocaleString()}</span>
                </span>
                <span>
                  Region: <span>{country.region}</span>
                </span>
                <span>
                  Sub Region: <span>{country.subregion}</span>
                </span>
                <span>
                  Capital: <span>{country.capital.join(", ")}</span>
                </span>
              </div>
              <div className="last">
                <span>
                  Top Level Domain: <span>{country.tld.join(", ")}</span>
                </span>
                <span>
                  Currencies: <span>{currencies}</span>
                </span>
                <span>
                  Languages: <span>{languages}</span>
                </span>
              </div>
            </div>
            {country.borders.length > 0 && (
              <div className="borders">
                <span>
                  Borders Countries:
                  {country.borders.map((border) => (
                    <Link
                      href={`/${border}`}
                      key={border}
                      className="border-country"
                    >
                      {border}
                    </Link>
                  ))}
                </span>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
