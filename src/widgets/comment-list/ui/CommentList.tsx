import { useComment } from "@/entities/comment/hooks/useComments";
import { CommentCard } from "@/entities/comment/ui/CommentCard";
import { CommentSkeleton } from "@/entities/comment/ui/CommentSkeleton";

export const CommentList = () => {
  const { data, isLoading, isError } = useComment();

  if (isError) {
    return (
      <div className="flex items-center justify-center h-64 text-red-500">
        Có lỗi xảy ra, thử lại sau!
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-3">
      {isLoading
        ? Array.from({ length: 6 }).map((_, index) => (
            <CommentSkeleton key={index} />
          ))
        : data?.map((cmt) => <CommentCard key={cmt.id} comment={cmt} />)}
    </div>
  );
};
