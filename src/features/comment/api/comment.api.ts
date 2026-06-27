import type { Comment } from "@/entities/comment/types/comment.type";
import { api } from "@/shared/api/client";

type CreateCommentPayload = {
  content: string;
};

export const createComment = async (
  payload: CreateCommentPayload,
): Promise<Comment> => {
  const { data } = await api.post("/comments", payload);
  return data;
};
