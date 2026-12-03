import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { LogOut, MessageSquare, Settings, User } from "lucide-react";

const Navbar = () => {
  const { logout, authUser } = useAuthStore();

  return (
    <header
      className="fixed top-0 z-40 w-full border-b border-base-300/50 bg-base-100/80 backdrop-blur-lg"
    >
      <div className="container mx-auto px-4 h-16">
        <div className="flex items-center justify-between h-full">
          <div className="flex items-center gap-8">
            <Link
              to="/"
              className="flex items-center gap-2.5 hover:opacity-80 transition-all group"
            >
              <div className="size-9 rounded-xl bg-brand-500/10 flex items-center justify-center shadow-sm group-hover:bg-brand-500/20 transition-all">
                <MessageSquare className="w-5 h-5 text-brand-500" />
              </div>
              <h1 className="text-xl font-bold text-base-content tracking-tight">Chatty</h1>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/settings"
              className="btn btn-sm gap-2.5 btn-ghost hover:bg-base-200 rounded-lg transition-all"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline font-medium">Settings</span>
            </Link>

            {authUser && (
              <>
                <Link
                  to="/profile"
                  className="btn btn-sm gap-2.5 btn-ghost hover:bg-base-200 rounded-lg transition-all"
                >
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline font-medium">Profile</span>
                </Link>

                <button
                  onClick={logout}
                  className="flex gap-2 items-center btn btn-sm btn-error btn-ghost rounded-lg transition-all hover:bg-error/10"
                >
                  <LogOut className="size-5" />
                  <span className="hidden sm:inline font-medium">Logout</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
