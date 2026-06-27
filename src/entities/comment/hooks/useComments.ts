import { useQuery } from "@tanstack/react-query";
import { commentApi } from "../api/commentApi";

export const useComment = () =>
  useQuery({
    queryKey: ["comments"],
    queryFn: () => commentApi.getAll(),
  });
