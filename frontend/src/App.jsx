import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Recipe from "./pages/Recipe";
import Explore from "./pages/Explore";
import RecipeDetail from "./pages/RecipeDetails";
import Navbar from "./components/Nav";
import FlavourPairing from "./pages/Flavours";


export default function App() {
  return (
     <div className="app-background">
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/recipe" element={<Recipe/>} />
        <Route path="/" element={<Explore/>} />
        <Route path="/recipe/:id" element={<RecipeDetail/>} />
         <Route path="/flavours" element={<FlavourPairing/>} />
      </Routes>
    </BrowserRouter>
    </div>
  );
}
