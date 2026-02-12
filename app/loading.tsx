export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center text-black">

      <div className="bg-white shadow-lg rounded-2xl p-8 text-center">
        <h2 className="text-xl font-semibold animate-pulse">
          Fetching Student Results...
        </h2>
      </div>
    </div>
  );
}
