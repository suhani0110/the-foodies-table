import React, { useState } from "react";
import axios from "axios";

const AIChatbot = () => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

const handleAsk = () => {
  const text = message.toLowerCase();

  let recommendations = [];

  if (
    text.includes("spicy") ||
    text.includes("hot") ||
    text.includes("masala")
  ) {
    recommendations = [
      "🔥 Paneer Tikka",
      "🥟 Veg Momos",
      "🍝 Pasta Roll",
    ];
  }

  else if (
    text.includes("breakfast") ||
    text.includes("morning")
  ) {
    recommendations = [
      "🥞 Pancakes",
      "🥪 Grilled Sandwich",
    ];
  }

  else if (
    text.includes("italian") ||
    text.includes("pasta")
  ) {
    recommendations = [
      "🍝 Creamy Pasta",
      "🍝 Pasta Roll",
    ];
  }

  else if (
    text.includes("burger") ||
    text.includes("fast food")
  ) {
    recommendations = [
      "🍔 Classic Burger",
      "🥪 Grilled Sandwich",
    ];
  }

  else if (
    text.includes("dessert") ||
    text.includes("sweet") ||
    text.includes("chocolate")
  ) {
    recommendations = [
      "🍫 Nutella Crunch",
      "🥞 Pancakes",
    ];
  }

  else if (
    text.includes("healthy") ||
    text.includes("light")
  ) {
    recommendations = [
      "🥪 Grilled Sandwich",
      "🍢 Paneer Tikka",
    ];
  }

  else {
    recommendations = [
      "🍔 Classic Burger",
      "🍢 Paneer Tikka",
      "🍝 Creamy Pasta",
    ];
  }

  setReply(recommendations.join("\n"));
};

  return (
    <>
      <button
        className="chatbotBtn"
        onClick={() => setOpen(!open)}
      >
        💬
      </button>

      {open && (
        <div className="chatbotBox">
          <h3>Foodies AI</h3>

          <input
            type="text"
            placeholder="Ask me what to eat..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button onClick={handleAsk}>
            Ask AI
          </button>

          {reply && (
            <div className="botReply">
              {reply}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default AIChatbot;