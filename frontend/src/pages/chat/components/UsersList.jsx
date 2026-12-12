import { useChatStore } from "@/stores/useChatStore";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/utils";
import { UsersListSkeleton } from "@/pages/chat/components/UsersListSkeleton";

export function UsersList() {
  const { users, isLoading, selectedUser, setSelectedUser, onlineUsers } = useChatStore();

  if (isLoading) return <UsersListSkeleton />;

  if (users.length === 0) {
    return <p className="p-4 text-sm text-text-subdued">No one to chat with yet.</p>;
  }

  return (
    <div className="divide-y divide-base-border/60">
      {users.map((user) => {
        const isSelected = selectedUser?._id === user._id;
        const isOnline = onlineUsers.has(user.clerkId);

        return (
          <button
            key={user._id}
            type="button"
            onClick={() => setSelectedUser(user)}
            className={cn(
              "flex w-full items-center gap-3 p-3 text-left hover:bg-white/5",
              isSelected && "bg-white/10"
            )}
          >
            <div className="relative shrink-0">
              <Avatar src={user.imageUrl} alt={user.fullName} className="size-10" />
              <span
                className={cn(
                  "absolute bottom-0 right-0 size-2.5 rounded-full ring-2 ring-base-elevated",
                  isOnline ? "bg-brand" : "bg-zinc-500"
                )}
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">{user.fullName}</p>
              <p className="text-xs text-text-subdued">{isOnline ? "Online" : "Offline"}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
