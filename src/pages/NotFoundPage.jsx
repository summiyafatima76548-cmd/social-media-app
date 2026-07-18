import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4">
      <div className="text-center">

        {/* Error Code */}
        <div className="text-7xl font-bold text-blue-600">
          404
        </div>

        {/* Heading */}
        <h1 className="mt-4 text-2xl font-bold text-gray-900">
          Page Not Found
        </h1>

        {/* Description */}
        <p className="mt-2 text-gray-500">
          Sorry, the page you are looking for does not exist.
        </p>

        {/* Back Button */}
        <Link
          to="/"
          className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Back to Home
        </Link>

      </div>
    </main>
  );
}

export default NotFoundPage;