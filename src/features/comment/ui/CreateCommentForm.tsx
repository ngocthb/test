import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCreateComment } from "../model/use-create-comment";

type Props = {
  onSuccess?: () => void;
};

export const CreateCommentForm = ({ onSuccess }: Props) => {
  const [content, setContent] = useState("");
  const { mutate, isPending } = useCreateComment();

  const handleSubmit = () => {
    mutate(
      { content },
      {
        onSuccess: () => {
          setContent("");
          onSuccess?.();
        },
      },
    );
  };

  return (
    <div className="flex items-center  gap-2  mt-4  ">
      <Input
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Nhập comment..."
        className="flex-1"
      />

      <Button onClick={handleSubmit} disabled={isPending || !content.trim()}>
        Gửi
      </Button>
    </div>
  );
};
