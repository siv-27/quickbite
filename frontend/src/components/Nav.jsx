import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/authContext";
import { 
  Home, 
  Search, 
  PlusCircle, 
  LayoutDashboard, 
  LogOut, 
  LogIn ,
  Sparkles
} from "lucide-react"; // Install with: npm install lucide-react
import "./Nav.css";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/">🍳 <span>QuickBite</span></Link>
      </div>


      <div className="nav-links">
        <Link to="/" className="nav-item">
          <Home size={20} />
          <span>Home</span>
        </Link>

         <Link to="/explore" className="nav-item">
          <Search size={20} />
          <span>Explore</span>
        </Link>


        {user ? (
          <>
            <Link to="/recipe" className="nav-item">
              <PlusCircle size={20} />
              <span>Generate</span>
            </Link>
            <Link to="/dashboard" className="nav-item">
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </Link>
                   <Link to="/flavours" className="nav-item">
                    <Sparkles size={20} />
                    <span>Flavours</span>
                    </Link>
            <button onClick={handleLogout} className="logout-btn">
              <LogOut size={20} />
              <span>Logout</span>
            </button>
     
          </>
        ) : (
          <Link to="/login" className="nav-item login-link">
            <LogIn size={20} />
            <span>Login</span>
          </Link>
        )}
      </div>
    </nav>
  );
}