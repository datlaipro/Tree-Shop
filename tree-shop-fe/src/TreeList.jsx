import { useEffect, useState } from "react";
import axios from "axios";
import "./TreeList.css";
import { useNavigate } from "react-router-dom";

function TreeList() {
  const [trees, setTrees] = useState([]);
  const navigate = useNavigate();

  const fetchTrees = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/gettrees");
      setTrees(res.data.data);
    } catch (err) {
      alert("❌ Lỗi khi tải cây: " + err.message);
    }
  };

  useEffect(() => {
    fetchTrees();
  }, []);

  const handleAddTree = () => {
    navigate("/trees");
  };

  const handleDelete = (treeId) => {
    if (window.confirm("Bạn có chắc muốn xóa cây này không?")) {
      axios
        .delete(`http://localhost:4000/api/delete/${treeId}`)
        .then((res) => {
          alert(res.data.message);
          fetchTrees(); // ✅ Cập nhật lại danh sách
        })
        .catch((err) => {
          alert("❌ Xóa thất bại: " + err.message);
        });
    }
  };

  const handleResetAll = () => {
    if (window.confirm("Bạn có chắc muốn xoá toàn bộ cây?")) {
      axios
        .post("http://localhost:4000/api/reset")
        .then((res) => {
          alert(res.data.message);
          fetchTrees(); // ✅ Cập nhật lại danh sách
        })
        .catch((err) => {
          alert("❌ Reset thất bại: " + err.message);
        });
    }
  };

  return (
    <div className="tree-container">
      <div className="tree-header">
        <h2>🌳 Danh sách cây</h2>
        <div>
          <button className="add-tree-btn" onClick={handleAddTree}>
            ➕ Thêm cây
          </button>
          <button className="reset-tree-btn" onClick={handleResetAll}>
            🔄 Reset danh sách
          </button>
        </div>
      </div>

      <table className="tree-table">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Image</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {trees.map((tree, index) => (
            <tr key={tree._id}>
              <td>{index + 1}</td>
              <td>{tree.treename}</td>
              <td>
                <img
                  src={tree.image}
                  alt={tree.treename}
                  className="tree-img"
                />
              </td>
              <td>{tree.description}</td>
              <td className="tree-actions">
                <button
                  className="edit-btn"
                  onClick={() => navigate(`/edit/${tree._id}`)}
                >
                  ✏️
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(tree._id)}
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TreeList;
