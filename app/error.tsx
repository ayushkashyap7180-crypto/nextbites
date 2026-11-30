"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main role="alert">
      <h1>Something went wrong!</h1>
      <p>We encountered an unexpected error. Please try again.</p>

      <button type="button" onClick={() => reset()}>
        Try Again
      </button>
    </main>
  );
}