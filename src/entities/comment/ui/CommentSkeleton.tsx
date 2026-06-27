export const CommentSkeleton = () => {
  return (
    <div className="rounded-xl border p-4 animate-pulse">
      <div className="flex items-center gap-2">
        <div className="h-4 w-2/3 bg-gray-200 rounded" />
      </div>

      <div className="flex justify-end gap-2 mt-3">
        <div className="h-8 w-16 bg-gray-200 rounded" />
        <div className="h-8 w-16 bg-gray-200 rounded" />
      </div>
    </div>
  );
};
