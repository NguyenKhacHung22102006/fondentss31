import React from "react";
import ReactMarkdown from "react-markdown";

function App() {
  const tasks = [
    { id: 1, title: "Học ReactJS", desc: "## Việc cần làm\n- Ôn JSX\n- Ôn component" },
    { id: 2, title: "Làm bài tập", desc: "### Chi tiết\n- Bài quản lý công việc\n- Bài markdown" },
  ];

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "sans-serif" }}>
      {/* Sidebar */}
      <div style={{ width: "200px", background: "#1e293b", color: "white", padding: "10px" }}>
        <h2>Manager</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li>📋 Công việc</li>
          <li>➕ Thêm mới</li>
        </ul>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: "20px" }}>
        <h1>Danh sách công việc</h1>
        <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tiêu đề</th>
              <th>Mô tả (Markdown)</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td>{task.id}</td>
                <td>{task.title}</td>
                <td>
                  <ReactMarkdown>{task.desc}</ReactMarkdown>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
