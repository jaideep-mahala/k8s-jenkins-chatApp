import { MessageSquare } from "lucide-react";

const NoChatSelected = () => {
  return (
    <div className="w-full flex flex-1 flex-col items-center justify-center p-16 bg-base-200/50">
      <div className="max-w-md text-center space-y-8 animate-[fade-in_0.6s_ease-out_forwards]">
        <div className="flex justify-center">
          <div className="relative">
            <div
              className="w-24 h-24 rounded-3xl bg-brand-500/10 flex items-center justify-center shadow-soft animate-pulse-slow"
            >
              <MessageSquare className="w-10 h-10 text-brand-500" />
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-base-content text-balance">Welcome to Chatty!</h2>
        <p className="text-lg text-base-content/60 leading-relaxed">
          Select a conversation from the sidebar to start chatting
        </p>
      </div>
    </div>
  );
};

export default NoChatSelected;
