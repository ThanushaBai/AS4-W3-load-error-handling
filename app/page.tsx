export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  // ✅ Await searchParams (important in Next 16)
  const params = await searchParams;

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 2500));

  if (params?.error === "true") {
    throw new Error("Failed to fetch student results.");
  }

  const student = {
    name: "Thanusha Bai",
    semester: "VI",
    cgpa: "8.5",
    status: "Pass",
  };

  return (
    <main className="min-h-screen banner-bg flex flex-col items-center justify-center p-6 text-black">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">
          Student Result Dashboard
        </h1>

        <div className="space-y-3 text-lg">
          <p><span className="font-semibold">Student Name:</span> {student.name}</p>
          <p><span className="font-semibold">Semester:</span> {student.semester}</p>
          <p><span className="font-semibold">CGPA:</span> {student.cgpa}</p>
          <p>
            <span className="font-semibold">Status:</span>{" "}
            <span className="text-green-600 font-bold">
              {student.status}
            </span>
          </p>
        </div>

        <a
          href="/?error=true"
          className="mt-6 inline-block text-center w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
        >
          Simulate Error
        </a>
      </div>
    </main>
  );
}
