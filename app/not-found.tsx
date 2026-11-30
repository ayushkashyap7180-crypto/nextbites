import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>404 - Recipe Not Found!</h1>
      <p>Sorry, we couldn't find this recipe.</p>
      <p>The recipe may have been removed or the URL may be incorrect.</p>

      <Link href="/">Back to Home</Link>
    </main>
  );
}