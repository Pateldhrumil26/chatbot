import React, { useEffect, useRef, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { BsSun, BsMoon } from "react-icons/bs";
import socket from "../socket/socket";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../Redux/features/themeSlice";

function Bot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.mode);

  // Auto scroll  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Listen socket response
  useEffect(() => {
    // OLD CHAT HISTORY
    socket.on("chatHistory", (history) => {
      setMessages(history);
    });

  
    socket.on("receiveMessage", (data) => {
  setMessages((prev) => [
    ...prev,
    { text: data.user, sender: "user" },
    { text: data.bot, sender: "bot" },
  ]);
  setLoading(false);
});


    return () => {
      socket.off("chatHistory");
      socket.off("receiveMessage");
    };
  }, []);

  const handleSendMessage = () => {
    if (!input.trim()) return;

    setLoading(true);
    socket.emit("sendMessage", input);
    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSendMessage();
  };

  // Dynamic styles based on theme
  const bg = theme === "dark" ? "#0d0d0d" : "#f5f5f5";
  const textColor = theme === "dark" ? "white" : "black";
  const userMsgBg = theme === "dark" ? "bg-blue-600" : "bg-blue-300";
  const botMsgBg = theme === "dark" ? "bg-gray-800" : "bg-gray-300";

  return (
    <div className={`flex flex-col min-h-screen`} style={{ background: bg, color: textColor }}>
      {/* Header */}
      <header
        className={`fixed top-0 left-0 w-full border-b z-10`}
        style={{ borderColor: theme === "dark" ? "#333" : "#ccc", background: bg }}
      >
        <div className="container mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-lg font-bold">dhrumil</h1>

          <div className="flex items-center gap-4">
            {/* Theme toggle button */}
            <button
              onClick={() => dispatch(toggleTheme())}
              className="p-2 rounded-full hover:bg-gray-700"
            >
              {theme === "dark" ? <BsSun size={20} /> : <BsMoon size={20} />}
            </button>

            <FaUserCircle size={30} />
          </div>
        </div>
      </header>

      {/* Chat */}
      <main className="flex-1 overflow-y-auto pt-20 pb-24 flex items-center justify-center">
        <div className="w-full max-w-4xl mx-auto px-4 flex flex-col space-y-3">
          {messages.length === 0 ? (
            <div className="text-center text-gray-400 text-lg">
              👋 Hi, I'm{" "}
              <span className="text-green-500 font-semibold">BotSpoof</span>.
            </div>
          ) : (
            <>
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`px-4 py-2 rounded-xl max-w-[75%] ${
                    msg.sender === "user" ? userMsgBg + " self-end" : botMsgBg + " self-start"
                  }`}
                  style={{ color: msg.sender === "user" ? "white" : textColor }}
                >
                  {msg.text}
                </div>
              ))}

              {loading && (
                <div className={`${botMsgBg} px-4 py-2 rounded-xl max-w-[60%] self-start`}>
                  Bot is typing...
                </div>
              )}

              <div ref={messagesEndRef} />
            </>
          )}
        </div>
      </main>

      {/* Input */}
      <footer
        className={`fixed bottom-0 left-0 w-full border-t z-10`}
        style={{ borderColor: theme === "dark" ? "#333" : "#ccc", background: bg }}
      >
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className={`flex rounded-full px-4 py-2`} style={{ background: theme === "dark" ? "#1a1a1a" : "#e0e0e0" }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              className="flex-1 bg-transparent outline-none"
              placeholder="Ask BotSpoof..."
              style={{ color: textColor }}
            />
            <button
              onClick={handleSendMessage}
              className="bg-green-600 px-4 rounded-full"
            >
              Send
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Bot;
