import { Link } from "react-router-dom";
import Clock from "../components/Clock";
import Counter from "../components/Counter";

function Home() {
  return (
    <div className="container mt-4">
      <Link to="/" className="btn btn-primary btn-sm me-2">
        Home
      </Link>

      <Link to="/books" className="btn btn-secondary btn-sm">
        Books
      </Link>

      <Clock />

      <Counter />

      <h2 className="mt-4">ยินดีต้อนรับสู่ Manga Library</h2>
      <p>เลือกเมนูเพื่อดูรายการหนังสือหรือฟีเจอร์ในเว็บไซต์</p>
    </div>
  );
}

export default Home;