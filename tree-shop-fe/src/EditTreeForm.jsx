import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddTreeForm.css"; // dùng lại CSS form thêm

function EditTreeForm() {
  const { id } = useParams(); // lấy id từ URL
  console.log("🧩 ID lấy được từ URL:", id); // ✅ kiểm tra

  const navigate = useNavigate();

  const [form, setForm] = useState({
    treename: "",
    description: "",
    image: "",
  });

  const [preview, setPreview] = useState("");

  // ✅ Lấy dữ liệu cây từ server theo ID
  useEffect(() => {
    const fetchTree = async () => {
      try {
        const res = await axios.get(
          `http://localhost:4000/api/gettreesid/${id}`
        );
        const tree = res.data.data; // ✅ Không dùng .find nữa

        if (!tree) {
          alert("Không tìm thấy cây!");
          return navigate("/trees");
        }

        setForm(tree);
        setPreview(tree.image);
      } catch (err) {
        alert("Lỗi khi tải cây: " + err.message);
      }
    };

    fetchTree();
  }, [id, navigate]);

  // ✅ Xử lý input thay đổi
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image" && files && files[0]) {
      const file = files[0];
      const localURL = URL.createObjectURL(file);
      setPreview(localURL);
      setForm({ ...form, image: localURL }); // chỉ demo
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  // ✅ Gửi cập nhật
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:4000/api/update/${id}`, form);
      alert("✅ Đã cập nhật cây!");
      navigate("/trees");
    } catch (err) {
      alert("❌ Cập nhật thất bại: " + err.message);
    }
  };

  return (
    <div className="container">
      <div className="sidebar">
        {preview ? (
          <img src={preview} alt="Preview" className="preview-image" />
        ) : (
          <div className="preview-placeholder">Chưa có ảnh</div>
        )}
      </div>

      <div className="form-area">
        <h2 className="title">Chỉnh sửa cây</h2>
        <form onSubmit={handleSubmit}>
          <label>Tree Name</label>
          <input
            name="treename"
            value={form.treename}
            placeholder="Tên cây"
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            placeholder="Mô tả"
            onChange={handleChange}
            rows={4}
            required
          />

          <label>Image</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
          />

          <div className="button-group">
            <button type="submit" className="btn add">
              Lưu thay đổi
            </button>
            <button
              type="button"
              className="btn reset"
              onClick={() => navigate("/trees")}
            >
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditTreeForm;
