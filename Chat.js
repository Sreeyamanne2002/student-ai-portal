import { useNavigate } from "react-router-dom";

function Chat() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => navigate("/home")}>⬅ Back</button>
      <h2>AI Chat Bot</h2>

      <p>Select Subject → Chapter → Ask questions</p>
    </div>
  );
}

export default Chat;
