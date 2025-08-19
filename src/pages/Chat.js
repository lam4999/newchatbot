import { useState } from "react";
import axios from "axios";

function Chat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    const token = localStorage.getItem("token");
    const res = await axios.post("http://localhost:5000/chat", { question }, {
      headers: { Authorization: token }
    });

    setMessages([...messages, { q: question, a: res.data.answer }]);
    setQuestion("");
  };

  return (
    <div>
      <h2>Chatbot</h2>
      <div>
        {messages.map((m, i) => (
          <div key={i}>
            <p><b>You:</b> {m.q}</p>
            <p><b>Bot:</b> {m.a}</p>
          </div>
        ))}
      </div>
      <input value={question} onChange={(e) => setQuestion(e.target.value)} />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default Chat;
