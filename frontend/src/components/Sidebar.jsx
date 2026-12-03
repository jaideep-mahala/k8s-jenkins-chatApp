import { useEffect, useState } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import SidebarSkeleton from "./skeletons/SidebarSkeleton";
import { Users, ChevronRight } from "lucide-react";

const Sidebar = () => {
  const { getUsers, users, selectedUser, setSelectedUser, isUsersLoading } = useChatStore();
  const { onlineUsers } = useAuthStore();
  const [showOnlineOnly, setShowOnlineOnly] = useState(false);

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const filteredUsers = showOnlineOnly
    ? users.filter((user) => onlineUsers.includes(user._id))
    : users;

  if (isUsersLoading) return <SidebarSkeleton />;

  return (
    <aside className="h-full border-r border-base-300 bg-base-100 flex flex-col transition-all duration-300">
      <div className="border-b border-base-300 p-5">
        <div className="flex items-center gap-2">
          <Users className="size-6 text-brand-500" />
          <span className="font-semibold text-base-content lg:block hidden">Contacts</span>
        </div>

        <div className="mt-4 flex items-center justify-between px-1">
          <label className="cursor-pointer flex items-center gap-2.5 group">
            <input
              type="checkbox"
              checked={showOnlineOnly}
              onChange={(e) => setShowOnlineOnly(e.target.checked)}
              className="checkbox checkbox-sm checkbox-primary"
            />
            <span className="text-sm font-medium text-base-content/80 group-hover:text-base-content transition-colors">
              Show online only
            </span>
          </label>
          <span className="text-xs font-medium text-base-content/50">
            {onlineUsers.length - 1} online
          </span>
        </div>
      </div>

      <div className="overflow-y-auto flex-1 py-4">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <button
              key={user._id}
              onClick={() => setSelectedUser(user)}
              className={`
                w-full p-3.5 flex items-center gap-4 rounded-xl transition-all duration-200
                ${selectedUser?._id === user._id
                  ? "bg-brand-50/50 border border-brand-200 shadow-sm"
                  : "hover:bg-base-200/50 border border-transparent"}
              `}
            >
              <div className="relative flex-shrink-0">
                <img
                  src={user.profilePic || "/avatar.png"}
                  alt={user.name}
                  className="size-11 object-cover rounded-full border border-base-200 shadow-sm"
                />
                {onlineUsers.includes(user._id) && (
                  <span className="absolute bottom-0 right-0 size-3 bg-success rounded-full border-2 border-base-100" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="font-medium text-base-content truncate">{user.fullName}</div>
                <div className="text-xs text-base-content/60 flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${onlineUsers.includes(user._id) ? "bg-success" : "bg-base-content/30"}`} />
                  {onlineUsers.includes(user._id) ? "Online" : "Offline"}
                </div>
              </div>

              <ChevronRight className="size-4 text-base-content/30 hidden sm:block" />
            </button>
          ))
        ) : (
          <div className="text-center py-8 px-4">
            <div className="w-10 h-10 rounded-full bg-base-200 flex items-center justify-center mx-auto mb-3">
              <Users className="w-5 h-5 text-base-content/40" />
            </div>
            <p className="text-sm text-base-content/50">No online users</p>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
