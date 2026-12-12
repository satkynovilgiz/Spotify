import { useEffect, useRef } from "react";
import { useChatStore } from "@/stores/useChatStore";
import { useIdentity } from "@/providers/IdentityContext";
import { cn } from "@/lib/utils";
import { UsersList } from "@/pages/chat/components/UsersList";
import { ChatHeader } from "@/pages/chat/components/ChatHeader";
import { MessageInput } from "@/pages/chat/components/MessageInput";

function formatTime(dateString) {
  const date = new Date(dateString);
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  return `${hours}:${minutes}`;
}

export function ChatPage() {
  const { userId } = useIdentity();
  const { selectedUser, messages, fetchMessages } = useChatStore();
  const scrollRef = useRef(null);

  useEffect(() => {
    if (selectedUser) fetchMessages(selectedUser.clerkId);
  }, [selectedUser, fetchMessages]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex h-full">
      <div className="w-[300px] shrink-0 overflow-y-auto border-r border-base-border scrollbar-thin">
        <UsersList />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        {selectedUser ? (
          <>
            <ChatHeader />

            <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
              <div className="flex flex-col gap-3">
                {messages.map((message) => {
                  const isMine = message.senderId === userId;

                  return (
                    <div
                      key={message._id}
                      className={cn("flex", isMine ? "justify-end" : "justify-start")}
                    >
                      <div
                        className={cn(
                          "max-w-xs rounded-2xl px-4 py-2 text-sm",
                          isMine ? "bg-brand text-black" : "bg-base-card text-white"
                        )}
                      >
                        <p>{message.content}</p>
                        <p
                          className={cn(
                            "mt-1 text-right text-[10px]",
                            isMine ? "text-black/60" : "text-text-subdued"
                          )}
                        >
                          {formatTime(message.createdAt)}
                        </p>
                      </div>
                    </div>
                  );
                })}
                <div ref={scrollRef} />
              </div>
            </div>

            <MessageInput />
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center text-text-subdued">
            Select a friend to start chatting.
          </div>
        )}
      </div>
    </div>
  );
}
