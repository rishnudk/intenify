export default function SkeletonCard() {
  return (
    <div className="bg-white border border-gray-100 p-10 rounded-none h-full flex flex-col">
      <div className="h-8 w-3/4 bg-gray-100 rounded-lg mb-4 animate-shimmer" />
      <div className="h-4 w-full bg-gray-50 rounded-lg mb-2 animate-shimmer" />
      <div className="h-4 w-5/6 bg-gray-50 rounded-lg mb-8 animate-shimmer" />
      
      <div className="flex flex-wrap gap-2 mb-10">
        <div className="h-6 w-16 bg-gray-50 rounded-full animate-shimmer" />
        <div className="h-6 w-20 bg-gray-50 rounded-full animate-shimmer" />
      </div>

      <div className="mt-auto h-12 w-full bg-gray-100 rounded-2xl animate-shimmer" />
    </div>
  );
}
