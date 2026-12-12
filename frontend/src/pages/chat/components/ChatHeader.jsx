import { useChatStore } from "@/stores/useChatStore";
import { Avatar } from "@/components/ui/Avatar";

export function ChatHeader() {
  const { selectedUser, onlineUsers } = useChatStore();
  if (!selectedUser) return null;

  const isOnline = onlineUsers.has(selectedUser.clerkId);

  return (
    <div className="flex items-center gap-3 border-b border-base-border p-4">
      <Avatar src={selectedUser.imageUrl} alt={selectedUser.fullName} className="size-10" />
      <div>
        <p className="font-medium text-white">{selectedUser.fullName}</p>
        <p className="text-xs text-text-subdued">{isOnline ? "Online" : "Offline"}</p>
      </div>
    </div>
  );
}
