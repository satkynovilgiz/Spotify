import { useState } from "react";
import { Send } from "lucide-react";
import { useChatStore } from "@/stores/useChatStore";
import { useIdentity } from "@/providers/IdentityContext";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function MessageInput() {
  const [content, setContent] = useState("");
  const { userId } = useIdentity();
  const { selectedUser, sendMessage } = useChatStore();

  const handleSend = (event) => {
    event.preventDefault();
    if (!content.trim() || !selectedUser || !userId) return;

    sendMessage(selectedUser.clerkId, userId, content.trim());
    setContent("");
  };

  return (
    <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-base-border p-4">
      <Input
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Type a message"
        className="flex-1"
      />
      <Button type="submit" size="icon" disabled={!content.trim()} aria-label="Send message">
        <Send className="size-4" />
      </Button>
    </form>
  );
}
