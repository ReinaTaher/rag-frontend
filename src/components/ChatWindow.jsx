import MessageBubble from "./MessageBubble"

const messages = [
  { role: "user", content: "What is access control?" },
  { role: "assistant", content: "It manages who can access what in a system." },
  { role: "user", content: "What is RBAC?" },
  { role: "assistant", content: "Role-Based Access Control assigns permissions based on roles." }
]

export default function ChatWindow() {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-2">
      {messages.map((msg, i) => (
        <MessageBubble key={i} {...msg} />
      ))}
    </div>
  )
}