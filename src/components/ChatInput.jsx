export default function ChatInput() {
  return (
    <div className="border-t bg-white p-3 flex items-center gap-2">
      <input
        className="flex-1 border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        placeholder="Ask something..."
      />

      <button className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700">
        Send
      </button>
    </div>
  )
}