import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>404 - Recipe Not Found!</h1>

      <p>Sorry, we couldn't find this recipe.</p>

      <Link href="/">
        Back to Home
      </Link>
    </main>
  );
}