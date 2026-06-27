import { CreateCommentForm } from "@/features/comment/ui/CreateCommentForm";

import { CommentList } from "@/widgets/comment-list/ui/CommentList";

export const HomePage = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Danh sách các comment</h1>
      <CommentList />
      <CreateCommentForm />
    </div>
  );
};
