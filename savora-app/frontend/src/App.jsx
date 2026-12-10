// File path: frontend/src/App.jsx
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { CartProvider } from "./context/CartContext";

// Components
import Layout from "./components/Layout";

// Pages
import Home from "./pages/Home";
import CreateAccount from "./pages/CreateAccount";
import Login from "./pages/Login";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import OrderSuccess from "./pages/OrderSuccess";
import Reserve from "./pages/Reserve";
import Profile from "./pages/Profile";
import Kitchen from "./pages/Kitchen";
import AdminMenu from "./pages/AdminMenu";

// The Security Bouncer
const AdminRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("savora_user") || "{}");
  if (user.role !== "admin") return <Navigate to="/menu" replace />;
  return children;
};

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-zinc-950 text-neutral-200 antialiased selection:bg-amber-500 selection:text-black">
          <Routes>
            {/* 🚪 PUBLIC ROUTES (No Sidebar here) */}
            <Route path="/" element={<Home />} />
            <Route path="/create-account" element={<CreateAccount />} />
            <Route path="/login" element={<Login />} />

            {/* 📱 PROTECTED ROUTES (Wrapped in the Master Dashboard Layout!) */}
            <Route element={<Layout />}>
              {/* THE DINER'S LINKS */}
              <Route path="/menu" element={<Menu />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/success" element={<OrderSuccess />} />
              <Route path="/reserve" element={<Reserve />} />
              <Route path="/profile" element={<Profile />} />

              {/* THE ADMIN LINKS */}
              <Route
                path="/kitchen"
                element={
                  <AdminRoute>
                    <Kitchen />
                  </AdminRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <AdminMenu />
                  </AdminRoute>
                }
              />
            </Route>
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
