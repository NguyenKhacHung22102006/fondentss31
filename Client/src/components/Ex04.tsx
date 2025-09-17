import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import axios from "axios";
import ReactMarkdown from "react-markdown";

// Trang danh sách bài viết
function ListPost() {
  const [posts, setPosts] = useState([]);

  // Gọi API bằng axios
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then((res) => {
        setPosts(res.data);
      })
      .catch((err) => {
        console.error("Lỗi khi gọi API:", err);
      });
  }, []);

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
                <ReactMarkdown>{post.body}</ReactMarkdown>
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
      {/* Navbar */}
      <div style={{ display: "flex", gap: "20px", padding: "10px", background: "#ddd" }}>
        <Link to="/"> Home</Link>
        <Link to="/list-post"> Danh sách bài viết</Link>
      </div>

      {/* Nội dung */}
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
