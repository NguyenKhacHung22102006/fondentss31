import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";

// Trang danh sách bài viết
function ListPost() {
  const posts = [
    { id: 1, title: "Bài viết 1", content: "## Nội dung bài viết 1\n- Ghi chú A\n- Ghi chú B" },
    { id: 2, title: "Bài viết 2", content: "### Nội dung bài viết 2\n- Ý chính 1\n- Ý chính 2" },
  ];

  return (
    <div>
      <h1>Danh sách bài viết</h1>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tiêu đề</th>
            <th>Nội dung (Markdown)</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>
                <ReactMarkdown>{post.content}</ReactMarkdown>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Trang Home
function Home() {
  return <h1>Trang chủ</h1>;
}

// App chính
function App() {
  return (
    <Router>
      <div style={{ display: "flex", gap: "20px", padding: "10px", background: "#ddd" }}>
        <Link to="/">🏠 Home</Link>
        <Link to="/list-post">📄 Danh sách bài viết</Link>
      </div>

      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/list-post" element={<ListPost />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
