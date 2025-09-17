import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [posts, setPosts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  // Giả lập API lấy danh sách bài viết
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then((res) => {
        // Thêm trạng thái giả (published = true)
        const data = res.data.map((p) => ({ ...p, published: true }));
        setPosts(data);
      });
  }, []);

  // Hàm mở modal
  const handleBlockClick = (post) => {
    setSelectedPost(post);
    setShowModal(true);
  };

  // Hàm xác nhận chặn
  const handleConfirmBlock = () => {
    if (!selectedPost) return;

    // Giả lập API update trạng thái
    axios
      .put(`https://jsonplaceholder.typicode.com/posts/${selectedPost.id}`, {
        ...selectedPost,
        published: !selectedPost.published, // đổi trạng thái
      })
      .then(() => {
        // Cập nhật lại danh sách bài viết trong state
        setPosts((prev) =>
          prev.map((p) =>
            p.id === selectedPost.id ? { ...p, published: !p.published } : p
          )
        );
        setShowModal(false); // đóng modal
        setSelectedPost(null);
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Quản lý bài viết</h1>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tiêu đề</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.published ? "Đã xuất bản" : "Ngừng xuất bản"}</td>
              <td>
                <button onClick={() => handleBlockClick(post)}>
                  {post.published ? "Chặn" : "Bỏ chặn"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal xác nhận */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}
        >
          <div style={{ background: "white", padding: "20px", borderRadius: "8px", width: "400px" }}>
            <h2>Xác nhận</h2>
            <p>
              Bạn có chắc chắn muốn{" "}
              {selectedPost?.published ? "ngừng xuất bản" : "xuất bản lại"} bài viết?
            </p>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
              <button onClick={() => setShowModal(false)}>Hủy</button>
              <button onClick={handleConfirmBlock}>Xác nhận</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
