"use client";

export default function Error({ error, reset }) {
  return (
    <main className="not-found" role="alert">
      <h1>Unable to load country data</h1>
      <p>{error.message}</p>
      <button type="button" onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}
