import { useState } from 'react';
import axios from 'axios';
import './AddTreeForm.css'; // tạo file CSS riêng
import { useNavigate } from 'react-router-dom'; // ✅ Thêm dòng này

function AddTreeForm() {
  const [form, setForm] = useState({
    treename: '',
    description: '',
    image: '', // đây là đường dẫn ảnh
  });

  const [preview, setPreview] = useState('');
    const navigate = useNavigate(); // ✅ Sử dụng navigate


  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === 'image' && files && files[0]) {
      const file = files[0];
      const localURL = URL.createObjectURL(file);
      setPreview(localURL);

      // 🟡 Nếu chỉ demo, ta có thể giữ nguyên local path làm minh họa
      // 🟢 Nếu muốn upload ảnh lên server, bạn cần dùng FormData (mình sẽ hỗ trợ thêm nếu bạn cần)
      setForm({ ...form, image: localURL });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:4000/api/addtrees', form);
      alert('✅ Thêm cây thành công!');
            navigate('/trees'); // 👉 Điều hướng đến trang danh sách cây

    } catch (err) {
      alert('❌ Gửi thất bại: ' + err.message);
    }
  };

  const handleReset = () => {
    setForm({ treename: '', description: '', image: '' });
    setPreview('');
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
        <h2 className="title">Tree Shop</h2>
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
            <button type="submit" className="btn add">Add</button>
            <button type="button" onClick={handleReset} className="btn reset">Reset</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddTreeForm;
