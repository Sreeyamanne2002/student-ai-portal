import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Header */}
      <div style={styles.header}>
        <img src={logo} alt="logo" style={styles.logo} />
        <div>Student Profile</div>
      </div>

      {/* Menu */}
      <div style={styles.menu}>
        <button style={styles.btn} onClick={() => navigate("/subjects")}>Subjects</button>
        <button style={styles.btn} onClick={() => navigate("/chat")}>AI Chat</button>
        <button style={styles.btn} onClick={() => navigate("/performance")}>Performance</button>
        <button style={styles.btn} onClick={() => navigate("/academic-year")}>Academic Year</button>
      </div>
    </div>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    borderBottom: "2px solid #1a7286ff"
  },
  logo: {
    height: "80px"
  },
  menu: {
    display: "flex",
    gap: "20px",
    padding: "40px",
    justifyContent: "center"
  },
  btn: {
    padding: "30px",       // 🔥 BUTTON SIZE
    fontSize: "18px",
    borderRadius: "10px",
    cursor: "pointer"
  }
};

export default Home;
