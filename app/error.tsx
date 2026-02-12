"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
return (
   <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-2xl p-8 text-center">
        <h2 className="text-red-600 text-xl font-bold mb-4">
           Unable to Fetch Results
        </h2>

        <p className="text-gray-600 mb-6">
          Something went wrong while retrieving student data.
        </p>

        <button
          onClick={() => reset()}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}