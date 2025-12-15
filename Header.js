function Header() {
  return (
    <div style={styles.header}>
      <div style={styles.logo}>📘 EduPortal</div>
      <div style={styles.profile}>👤 Student</div>
    </div>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    backgroundColor: "#f4f6f8",
    borderBottom: "1px solid #ddd"
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold"
  },
  profile: {
    cursor: "pointer"
  }
};

export default Header;
