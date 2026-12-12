import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Users } from "lucide-react";
import { useChatStore } from "@/stores/useChatStore";
import { Avatar } from "@/components/ui/Avatar";
import { Skeleton } from "@/components/ui/Skeleton";

export function FriendsActivity() {
  const navigate = useNavigate();
  const { users, fetchUsers, isLoading, onlineUsers, userActivities, setSelectedUser } =
    useChatStore();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const openChatWith = (user) => {
    setSelectedUser(user);
    navigate("/chat");
  };

  return (
    <aside className="hidden h-full w-[280px] shrink-0 flex-col gap-2 overflow-hidden p-2 lg:flex">
      <div className="flex min-h-0 flex-1 flex-col rounded-lg bg-base-elevated p-3">
        <div className="mb-2 flex items-center gap-2 px-1 text-text-subdued">
          <Users className="size-5" />
          <span className="text-sm font-semibold">Friend Activity</span>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto scrollbar-thin">
          {isLoading ? (
            <div className="space-y-3 p-2">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Skeleton className="size-10 shrink-0 rounded-full" />
                  <div className="flex-1 space-y-1">
                    <Skeleton className="h-3 w-2/3" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : users.length === 0 ? (
            <p className="p-2 text-sm text-text-subdued">No friends yet.</p>
          ) : (
            users.map((user) => {
              const isOnline = onlineUsers.has(user.clerkId);
              const activity = userActivities.get(user.clerkId);
              const isPlaying = activity && activity !== "Idle";

              return (
                <button
                  key={user._id}
                  type="button"
                  onClick={() => openChatWith(user)}
                  className="flex w-full items-center gap-3 rounded-md p-2 text-left hover:bg-white/5"
                >
                  <div className="relative shrink-0">
                    <Avatar src={user.imageUrl} alt={user.fullName} className="size-10" />
                    <span
                      className={`absolute bottom-0 right-0 size-2.5 rounded-full ring-2 ring-base-elevated ${
                        isOnline ? "bg-brand" : "bg-zinc-500"
                      }`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-white">{user.fullName}</p>
                    <p className="truncate text-xs text-text-subdued">
                      {isOnline ? (isPlaying ? activity : "Online") : "Offline"}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </aside>
  );
}
