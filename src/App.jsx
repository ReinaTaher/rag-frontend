import Header from "./components/Header"
import ChatWindow from "./components/ChatWindow"
import ChatInput from "./components/ChatInput"
import { Card } from "@/components/ui/card"

export default function App() {
  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <Header />

      <div className="flex-1 flex justify-center p-4">
        <Card className="w-full max-w-3xl flex flex-col">
          <ChatWindow />
          <ChatInput />
        </Card>
      </div>
    </div>
  )
}