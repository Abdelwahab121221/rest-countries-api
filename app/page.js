import CountryExplorer from "./components/CountryExplorer";
import Header from "../src/components/Header";
import { getCountries } from "../src/lib/countries";
import { connection } from "next/server";

export const revalidate = 3600;

export default async function HomePage() {
  await connection();
  const countries = (await getCountries()).filter(
    (country) => country.name.common !== "Israel"
  );

  return (
    <>
      <Header />
      <CountryExplorer countries={countries} />
    </>
  );
}
