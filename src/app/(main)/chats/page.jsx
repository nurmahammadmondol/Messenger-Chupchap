
"use client";

import { useState } from "react";
import chatsData from "@/data/chats.json";
import {
  ArrowLeft,
  Search,
  Send,
  MessageCircle,
  Plus,
  Phone,
  Video,
  MoreVertical,
} from "lucide-react";

export default function ChatsPage() {
  const [chats, setChats] = useState(chatsData);
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const selectedChat = chats.find(
    (chat) => chat.id === selectedChatId
  );

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(search.toLowerCase())
  );

  // Send Message
  const handleSendMessage = (e) => {
    e.preventDefault();

    if (!message.trim() || !selectedChat) return;

    const newMessage = {
      id: Date.now(),
      text: message.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      sender: "me",
    };

    setChats((prevChats) =>
      prevChats.map((chat) =>
        chat.id === selectedChatId
          ? {
              ...chat,
              messages: [...chat.messages, newMessage],
              lastMessage: newMessage.text,
              time: "Now",
            }
          : chat
      )
    );

    setMessage("");
  };

  return (
    <div className="h-[calc(100dvh-80px)] min-h-[450px] overflow-hidden rounded-xl border border-gray-200 bg-white">

      <div className="flex h-full">

        {/* LEFT SIDE: CHAT LIST */}
        <aside
          className={`w-full shrink-0 flex-col border-r border-gray-200 md:w-80 lg:w-96 ${
            selectedChat ? "hidden md:flex" : "flex"
          }`}
        >
          {/* Header */}
          <div className="border-b border-gray-200 p-5">
            <div className="mb-3 flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-900">
                Chats
              </h1>

              <button
                className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-500 transition hover:bg-red-100"
                title="New chat"
              >
                <Plus size={20} />
              </button>
            </div>

            {/* Search */}
            <div className="flex items-center gap-2 rounded-xl bg-gray-100 px-4">
              <Search size={18} className="text-gray-400" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search or start a chat"
                className="w-full bg-transparent py-3 text-sm outline-none"
              />
            </div>
          </div>

          {/* Chat List */}
          <div className="flex-1 overflow-y-auto">
            {filteredChats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setSelectedChatId(chat.id)}
                className={`flex w-full items-center gap-3 p-4 text-left transition hover:bg-gray-50 ${
                  selectedChatId === chat.id ? "bg-red-50" : ""
                }`}
              >
                {/* Avatar */}
                <div className="relative shrink-0">
                  <img
                    src={chat.avatar}
                    alt={chat.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />

                  {chat.online && (
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
                  )}
                </div>

                {/* User Info */}
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold text-gray-900">
                    {chat.name}
                  </h3>

                  <p className="mt-1 truncate text-sm text-gray-500">
                    {chat.lastMessage}
                  </p>
                </div>

                {/* Time and Unread */}
                <div className="flex shrink-0 flex-col items-end gap-2">
                  <span className="text-xs text-gray-400">
                    {chat.time}
                  </span>

                  {chat.unread > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs text-white">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </button>
            ))}

            {filteredChats.length === 0 && (
              <p className="p-6 text-center text-sm text-gray-500">
                No chats found.
              </p>
            )}
          </div>
        </aside>

        {/* RIGHT SIDE: CHAT OR WELCOME */}
        <main
          className={`min-w-0 flex-1 flex-col ${
            selectedChat ? "flex" : "hidden md:flex"
          }`}
        >
          {selectedChat ? (
            <>
              {/* Chat Header */}
              <div className="flex items-center justify-between border-b border-gray-200 p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <button
                    onClick={() => setSelectedChatId(null)}
                    className="rounded-full p-2 text-gray-500 hover:bg-gray-100 md:hidden"
                  >
                    <ArrowLeft size={20} />
                  </button>

                  <img
                    src={selectedChat.avatar}
                    alt={selectedChat.name}
                    className="h-10 w-10 rounded-full object-cover"
                  />

                  <div className="min-w-0">
                    <h2 className="truncate font-semibold text-gray-900">
                      {selectedChat.name}
                    </h2>

                    <p className="text-xs text-green-500">
                      {selectedChat.online ? "Online" : "Offline"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-red-500">
                  <button className="rounded-full p-2 hover:bg-red-50">
                    <Phone size={19} />
                  </button>

                  <button className="rounded-full p-2 hover:bg-red-50">
                    <Video size={20} />
                  </button>

                  <button className="rounded-full p-2 hover:bg-red-50">
                    <MoreVertical size={20} />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4 md:p-6">
                <p className="py-2 text-center text-xs font-medium text-gray-400">
                  TODAY
                </p>

                {selectedChat.messages?.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${
                      msg.sender === "me"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 md:max-w-[70%] ${
                        msg.sender === "me"
                          ? "rounded-br-sm bg-red-500 text-white"
                          : "rounded-bl-sm bg-white text-gray-800 shadow-sm"
                      }`}
                    >
                      <p className="break-words text-sm">
                        {msg.text}
                      </p>

                      <p
                        className={`mt-1 text-right text-[10px] ${
                          msg.sender === "me"
                            ? "text-red-100"
                            : "text-gray-400"
                        }`}
                      >
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <form
                onSubmit={handleSendMessage}
                className="flex items-center gap-3 border-t border-gray-200 bg-white p-4"
              >
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={`Message ${selectedChat.name}...`}
                  className="min-w-0 flex-1 rounded-full bg-gray-100 px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-red-400"
                />

                <button
                  type="submit"
                  disabled={!message.trim()}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-500 text-white transition hover:bg-red-600 disabled:opacity-50"
                >
                  <Send size={18} />
                </button>
              </form>
            </>
          ) : (
            /* Welcome Section */
            <div className="flex flex-1 flex-col items-center justify-center bg-gray-50 px-6 text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-red-500 text-5xl font-bold text-white shadow-lg shadow-red-200">
                𝓒
              </div>

              <h2 className="mt-6 text-3xl font-bold text-gray-800">
                Welcome to Chupchap
              </h2>

              <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
                Connect with your friends and family.
                Select a conversation to start chatting.
              </p>

              <div className="mt-8 flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm text-gray-500 shadow-sm">
                <MessageCircle size={18} className="text-red-500" />
                Your conversations are waiting
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
