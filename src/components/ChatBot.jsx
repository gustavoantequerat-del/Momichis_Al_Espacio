import { useState } from "react";
import "./ChatBot.css";
import escobaIcon from "./escoba.png";

function ChatBot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const [resetNotice, setResetNotice] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async (text = input) => {
    if (!text.trim()) return;

    const userMessage = { sender: "user", text };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      const data = await res.json();
      const fullText = data.response || "No tengo una respuesta en este momento.";

      // 💬 Efecto de tipeo letra por letra
      let displayedText = "";
      const typingSpeed = 20; // milisegundos por letra (ajústalo a tu gusto)

      const typeMessage = () => {
        if (displayedText.length < fullText.length) {
          displayedText += fullText.charAt(displayedText.length);
          setMessages((prev) => {
            const updated = [...prev];
            if (updated[updated.length - 1]?.sender === "bot-temp") {
              updated[updated.length - 1].text = displayedText;
            } else {
              updated.push({ sender: "bot-temp", text: displayedText });
            }
            return updated;
          });
          setTimeout(typeMessage, typingSpeed);
        } else {
          // ✅ cuando termina, convierte el mensaje temporal en definitivo
          setMessages((prev) => {
            const updated = [...prev];
            const last = updated[updated.length - 1];
            if (last?.sender === "bot-temp") last.sender = "bot";
            return updated;
          });
          setIsTyping(false);
        }
      };

      typeMessage();
    } catch (err) {
      console.error("Error al enviar mensaje:", err);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Hubo un error al conectar con el servidor." },
      ]);
      setIsTyping(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    sendMessage(suggestion);
  };

  const handleResetChat = () => {
    setMessages([]);
    setInput("");
    setResetNotice(true);
    setTimeout(() => setResetNotice(false), 2500);
  };

  const suggestions = [
    "¿Qué es la Estación Espacial Internacional?",
    "¿Qué hace el módulo Cúpula?",
    "¿Qué es la microgravedad?",
    "¿Cómo viven los astronautas?",
    "¿Cuáles son los beneficios del espacio para la Tierra?",
  ];

  return (
    <>
      {/* Botón flotante */}
      <button className="chat-toggle-button" onClick={() => setOpen(!open)}>
        💬
      </button>

      {/* Ventana del chat */}
      {open && (
        <div className="chat-container">
          <div className="chat-header">
            Chatbot Espacial
            <button className="reset-button" onClick={handleResetChat}>
              <img src={escobaIcon} alt="Reiniciar chat" className="reset-icon" />
            </button>
          </div>

          {resetNotice && <div className="reset-notice">💫 Chat reiniciado</div>}

          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`message ${msg.sender}`}>
                {msg.text}
              </div>
            ))}

            {/* ⏳ Indicador de escritura */}
            {isTyping && (
              <div className="message bot typing-indicator">
                <span>.</span><span>.</span><span>.</span>
              </div>
            )}
          </div>

          {/* Sugerencias iniciales */}
          {messages.length === 0 && (
            <div className="chat-suggestions">
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => handleSuggestionClick(s)}
                  className="suggestion-button"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <div className="chat-input">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu mensaje..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={() => sendMessage()}>➤</button>
          </div>
        </div>
      )}
    </>
  );
}

export default ChatBot;
