import Head from "next/head";
import Link from "next/link";

export default function Travel() {
  return (
    <>
      <Head>
        <title>Travel Outfits - AIOutfit</title>
        <meta name="description" content="Travel outfit recommendations" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-white">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Travel Outfits
            </h1>
            <p className="text-gray-600 mb-8">
              This is a placeholder page for travel outfit recommendations.
            </p>
            <Link
              href="/"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
