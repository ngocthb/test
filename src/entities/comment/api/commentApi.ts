import type { Comment } from "../types/comment.type";
import { api } from "@/shared/api/client";

export const commentApi = {
  getAll: async (): Promise<Comment[]> => {
    const { data } = await api.get("/comments");

    return data;
  },
};
