import subjects from "../data/subjectsData";

function Subjects() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Subjects</h2>

      {subjects.map((sub) => (
        <div key={sub.name} style={{ marginBottom: "15px" }}>
          <h3>{sub.name}</h3>
          <ul>
            {sub.chapters.map((ch) => (
              <li key={ch}>{ch}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default Subjects;
