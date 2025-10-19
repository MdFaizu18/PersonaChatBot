"use client"

import { useState, useRef, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Send, Bot, User, ArrowLeft, Users, Scale, HeadphonesIcon, Zap, Sparkles } from "lucide-react"

export default function PersonaChatbot() {
  const navigate = useNavigate()

  const [selectedPersona, setSelectedPersona] = useState("HR")
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const chatContainerRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return

    const userMessage = {
      id: Date.now().toString(),
      role: "user",
      content: inputMessage,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsLoading(true)

    try {
      const response = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          personaType: selectedPersona,
          message: inputMessage,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to get response")
      }

      const data = await response.json()

      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.response || data.message || "No response received",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("Error sending message:", error)
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const getPersonaIcon = () => {
    switch (selectedPersona) {
      case "HR":
        return <Users className="h-5 w-5" />
      case "Legal":
        return <Scale className="h-5 w-5" />
      case "L1":
        return <HeadphonesIcon className="h-5 w-5" />
      case "L2":
        return <Zap className="h-5 w-5" />
      default:
        return <Bot className="h-5 w-5" />
    }
  }

  const getPersonaColor = () => {
    switch (selectedPersona) {
      case "HR":
        return "bg-blue-500/20 text-blue-500"
      case "Legal":
        return "bg-purple-500/20 text-purple-500"
      case "L1":
        return "bg-green-500/20 text-green-500"
      case "L2":
        return "bg-orange-500/20 text-orange-500"
      default:
        return "bg-zinc-800 text-zinc-300"
    }
  }

  const getPersonaName = () => {
    switch (selectedPersona) {
      case "HR":
        return "HR Assistant"
      case "Legal":
        return "Legal Advisor"
      case "L1":
        return "L1 Support"
      case "L2":
        return "L2 Support"
      default:
        return "AI Assistant"
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-5xl overflow-hidden rounded-xl border border-zinc-800/50 bg-zinc-900/50 shadow-2xl backdrop-blur-xl">
        {/* Header */}
        <div className="border-b border-zinc-800/50 bg-gradient-to-r from-zinc-900/80 to-zinc-900/60 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/")}
                className="flex h-9 w-9 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-balance text-2xl font-semibold tracking-tight text-zinc-100">
                    {getPersonaName()}
                  </h1>
                  <Sparkles className="h-5 w-5 text-blue-500" />
                </div>
                <p className="mt-0.5 text-sm text-zinc-400">Enterprise AI Assistant</p>
              </div>
            </div>
            <div className={`rounded-full p-3 ${getPersonaColor()}`}>{getPersonaIcon()}</div>
          </div>
        </div>

        {/* Persona Selector */}
        <div className="border-b border-zinc-800/50 bg-zinc-800/20 px-6 py-4">
          <label htmlFor="persona-select" className="mb-2 block text-sm font-medium text-zinc-100">
            Switch Persona
          </label>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { value: "HR", label: "HR", icon: Users, color: "hover:border-blue-500/50" },
              { value: "Legal", label: "Legal", icon: Scale, color: "hover:border-purple-500/50" },
              { value: "L1", label: "L1 Support", icon: HeadphonesIcon, color: "hover:border-green-500/50" },
              { value: "L2", label: "L2 Support", icon: Zap, color: "hover:border-orange-500/50" },
            ].map((persona) => (
              <button
                key={persona.value}
                onClick={() => setSelectedPersona(persona.value)}
                className={`flex items-center gap-2 rounded-lg border-2 bg-zinc-900 px-4 py-3 text-sm font-medium transition-all ${
                  selectedPersona === persona.value
                    ? "border-blue-500 bg-blue-500/10 text-blue-500"
                    : `border-zinc-800 text-zinc-400 ${persona.color}`
                }`}
              >
                <persona.icon className="h-4 w-4" />
                {persona.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Messages Area */}
        <div ref={chatContainerRef} className="h-[500px] overflow-y-auto bg-zinc-950/50 p-6">
          {messages.length === 0 ? (
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <div className="relative mx-auto mb-4 inline-block">
                  <div className="absolute inset-0 animate-pulse rounded-full bg-blue-500/20 blur-2xl" />
                  <div className={`relative rounded-2xl p-4 ${getPersonaColor()}`}>{getPersonaIcon()}</div>
                </div>
                <p className="text-balance mb-2 text-lg font-medium text-zinc-100">
                  Start a conversation with {getPersonaName()}
                </p>
                <p className="text-pretty text-sm text-zinc-400">Ask me anything about my area of expertise</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex animate-in fade-in slide-in-from-bottom-2 duration-300 ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`flex max-w-[80%] gap-3 ${message.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                  >
                    <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full">
                      <div
                        className={`flex h-full w-full items-center justify-center ${
                          message.role === "user"
                            ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white"
                            : getPersonaColor()
                        }`}
                      >
                        {message.role === "user" ? <User className="h-4 w-4" /> : getPersonaIcon()}
                      </div>
                    </div>
                    <div
                      className={`rounded-2xl px-4 py-3 shadow-md ${
                        message.role === "user"
                          ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white"
                          : "border border-zinc-800/50 bg-zinc-900 text-zinc-100"
                      }`}
                    >
                      <p className="text-pretty text-sm leading-relaxed">{message.content}</p>
                      <span className="mt-1 block text-xs opacity-60">
                        {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex animate-in fade-in slide-in-from-bottom-2 justify-start duration-300">
                  <div className="flex max-w-[80%] gap-3">
                    <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full">
                      <div className={`flex h-full w-full items-center justify-center ${getPersonaColor()}`}>
                        {getPersonaIcon()}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 rounded-2xl border border-zinc-800/50 bg-zinc-900 px-4 py-3 shadow-md">
                      <svg
                        className="h-4 w-4 animate-spin text-blue-500"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      <span className="text-sm text-zinc-400">Thinking...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="border-t border-zinc-800/50 bg-gradient-to-r from-zinc-900/80 to-zinc-900/60 p-4 backdrop-blur-sm">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              disabled={isLoading}
              className="flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isLoading}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-500 text-white shadow-lg transition-colors hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 text-center text-xs text-zinc-500">Press Enter to send • Shift + Enter for new line</p>
        </div>
      </div>
    </div>
  )
}
