import { X } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();

  const isOnline = onlineUsers.includes(selectedUser._id);

  return (
    <div className="p-4 border-b border-base-300 bg-base-100/50 backdrop-blur-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <img
              src={selectedUser.profilePic || "/avatar.png"}
              alt={selectedUser.fullName}
              className="size-11 object-cover rounded-2xl border border-base-200 shadow-sm"
            />
            {isOnline && (
              <span className="absolute bottom-0 right-0 size-3 bg-success rounded-full border-2 border-base-100" />
            )}
          </div>

          <div>
            <h3 className="font-semibold text-base-content">{selectedUser.fullName}</h3>
            <p className="text-sm text-base-content/60 flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${isOnline ? "bg-success" : "bg-base-content/30"}`} />
              {isOnline ? "Online" : "Offline"}
            </p>
          </div>
        </div>

        <button onClick={() => setSelectedUser(null)} className="btn btn-circle btn-ghost hover:bg-base-200 rounded-lg transition-all">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ChatHeader;
