import ChatWindow from "@/components/ChatWindow";

export default function ChatPage() {
  return (
    <div className="h-full">
      <h2 className="text-xl font-semibold mb-4">Onboarding Assistant</h2>
      <div className="h-[calc(100%-2rem)]">
        <ChatWindow />
      </div>
    </div>
  );
}
