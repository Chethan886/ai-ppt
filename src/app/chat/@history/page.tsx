import { ChatSidebar } from "@/components/chat-sidebar"; // We will create this next
export default function HistoryPage() {
  // This component is simple, it just renders the sidebar.
  // The ChatLayout puts this component in the "history" slot.
  return <ChatSidebar />;
}