import type { Comment } from "../types/comment.type";

interface CommentCardProps {
  comment: Comment;
}

export const CommentCard = ({ comment }: CommentCardProps) => {
  return (
    <div className="rounded-xl border p-4">
      <div className="flex items-center gap-2">
        <div className="flex-1">
          <span className={comment.status ? "line-through" : ""}>
            {comment.content}
          </span>
        </div>
      </div>
    </div>
  );
};
