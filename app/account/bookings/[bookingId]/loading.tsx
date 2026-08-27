export default function Loading() {
  return (
    <div className="space-y-4">
      <div className="h-10 w-64 animate-pulse rounded bg-gray-200" />

      <div className="rounded-xl border bg-white p-6">
        <div className="space-y-4">
          <div className="h-6 w-72 animate-pulse rounded bg-gray-200" />
          <div className="h-5 w-56 animate-pulse rounded bg-gray-200" />
          <div className="h-5 w-48 animate-pulse rounded bg-gray-200" />
          <div className="h-5 w-40 animate-pulse rounded bg-gray-200" />
        </div>
      </div>
    </div>
  );
}