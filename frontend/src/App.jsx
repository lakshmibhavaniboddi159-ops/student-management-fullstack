import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/students")
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : res.data.students || [];
        setStudents(list);
        setLoading(false);
      })
      .catch(() => {
        setError("Backend API నుండి డేటా రాలేదు. Server రన్ అవుతోందో చెక్ చేయండి.");
        setLoading(false);
      });
  }, []);

  const filtered = students.filter((s) =>
    Object.values(s).some((val) =>
      String(val ?? "").toLowerCase().includes(search.toLowerCase())
    )
  );

  const cols = filtered.length
    ? Object.keys(filtered[0])
    : students.length
    ? Object.keys(students[0])
    : [];

  return (
    <div style={{ maxWidth: 850, margin: "30px auto", padding: "0 16px", fontFamily: "sans-serif" }}>
      <h2>Student Management System</h2>

      <input
        type="text"
        placeholder="Search student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", padding: 10, fontSize: 15, marginBottom: 16 }}
      />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <table border="1" cellPadding="8" cellSpacing="0" width="100%">
          <thead>
            <tr>
              {cols.map((c) => (
                <th key={c} style={{ textAlign: "left" }}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length ? (
              filtered.map((row, idx) => (
                <tr key={row.id ?? idx}>
                  {cols.map((c) => (
                    <td key={c}>{String(row[c] ?? "")}</td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={cols.length || 1} style={{ textAlign: "center" }}>
                  No students found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}