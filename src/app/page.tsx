import { prisma } from "@/lib/prisma";

export default async function Home() {
  const subjects = await prisma.subject.findMany({
    orderBy: {
      name: "asc",
    },
  });

  return (
  <main className="mx-auto max-w-5xl p-8">
    <h1 className="mb-8 text-4xl font-bold">
      📚 Study Tracker
    </h1>

    <button className="mb-8 rounded-lg bg-blue-600 px-5 py-2 font-medium text-white transition hover:bg-blue-700">
      + New Task
    </button>

    <h2 className="mb-4 text-2xl font-semibold">
      Subjects
    </h2>

    <div className="grid gap-4 md:grid-cols-2">
      {subjects.map((subject) => (
        <div
          key={subject.id}
          className="rounded-xl border bg-white p-5 shadow-sm transition hover:shadow-md"
          style={{
            borderLeft: `6px solid ${subject.color ?? "#3B82F6"}`,
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="h-4 w-4 rounded-full border"
              style={{
                backgroundColor: subject.color ?? "#3B82F6",
              }}
            />

            <h3 className="text-lg font-semibold">
              {subject.name}
            </h3>
          </div>
        </div>
      ))}
    </div>

    <h2 className="mt-10 mb-4 text-2xl font-semibold">
      Recent Tasks
    </h2>

    <div className="rounded-xl border border-dashed p-6 text-center text-gray-500">
      No tasks yet.
    </div>
  </main>
);
}

