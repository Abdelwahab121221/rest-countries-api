import Link from "next/link";
import Header from "../src/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="not-found">
        <h1>404 - Page Not Found</h1>
        <p>Sorry, the country you are looking for could not be found.</p>
        <Link href="/">Go back to the homepage</Link>
      </main>
    </>
  );
}
