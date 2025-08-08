import TreeList from './TreeList';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AddTreeForm from './addTreeForm';
import EditTreeForm from './EditTreeForm'; // ✅

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/trees" element={<AddTreeForm />} />
        <Route path="/" element={<TreeList />} />
        <Route path="/edit/:id" element={<EditTreeForm />} /> {/* ✅ */}

      </Routes>
    </Router>
  );
}

export default App;
