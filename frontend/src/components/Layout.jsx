import { useState, useEffect } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { 
  FaHome, 
  FaBoxOpen, 
  FaInfoCircle, 
  FaTags, 
  FaBars, 
  FaTimes,
  FaSignOutAlt,
  FaSun,
  FaMoon,
  FaShoppingCart,
  FaUsers,
  FaListAlt
} from "react-icons/fa";
import { useAuth } from "../Contexts/AuthContext";
import { useTheme } from "../Contexts/themes";
import "../index.css";

const Layout = () => {
  const { setAuthUser, isLoggedIN, setIsLoggedIn } = useAuth();
  const { darkMode, setDarkMode } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const navigate = useNavigate();

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const handleLogout = (e) => {
    e.preventDefault();
    setIsLoggedIn(false);
    setAuthUser(null);
    localStorage.removeItem("token");
    navigate('/');
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className={`flex min-h-screen ${darkMode ? "bg-black text-white" : "bg-white text-black"}`}>
     
      <aside //desk
        className={`hidden md:flex flex-col h-screen fixed ${darkMode ? "bg-black border-r border-white" : "bg-white border-r border-black"} transition-all duration-300 ease-in-out 
        ${sidebarOpen ? "w-64" : "w-20"}`}
      >
        <div className={`flex items-center ${sidebarOpen ? "justify-between" : "justify-center"} 
          p-4 ${darkMode ? "border-b border-white" : "border-b border-black"}`}>
          {sidebarOpen && (
            <h1 className="text-xl font-bold tracking-wide">Prodify</h1>
          )}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className={`p-2 rounded-full ${darkMode ? "hover:bg-white hover:text-black" : "hover:bg-black hover:text-white"}`}
          >
            {sidebarOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-2">
          <ul className="space-y-2">
            <li>
              <Link 
                to="/home" 
                className={`flex items-center p-3 rounded-lg ${darkMode ? "hover:bg-white hover:text-black" : "hover:bg-black hover:text-white"} transition-colors duration-200`}
              >
                <FaHome className="text-lg" />
                {sidebarOpen && <span className="ml-3">Home</span>}
              </Link>
            </li>
            
            <li>
              <Link 
                to="/getAllProducts/" 
                className={`flex items-center p-3 rounded-lg ${darkMode ? "hover:bg-white hover:text-black" : "hover:bg-black hover:text-white"} transition-colors duration-200`}
              >
                <FaBoxOpen className="text-lg" />
                {sidebarOpen && <span className="ml-3">Products</span>}
              </Link>
            </li>
            
            <li>
              <Link 
                to="/orders" 
                className={`flex items-center p-3 rounded-lg ${darkMode ? "hover:bg-white hover:text-black" : "hover:bg-black hover:text-white"} transition-colors duration-200`}
              >
                <FaShoppingCart className="text-lg" />
                {sidebarOpen && <span className="ml-3">Orders</span>}
              </Link>
            </li>
            
            <li>
              <Link 
                to="/clients" 
                className={`flex items-center p-3 rounded-lg ${darkMode ? "hover:bg-white hover:text-black" : "hover:bg-black hover:text-white"} transition-colors duration-200`}
              >
                <FaUsers className="text-lg" />
                {sidebarOpen && <span className="ml-3">Clients</span>}
              </Link>
            </li>
            
            <li>
              <Link 
                to="/categories" 
                className={`flex items-center p-3 rounded-lg ${darkMode ? "hover:bg-white hover:text-black" : "hover:bg-black hover:text-white"} transition-colors duration-200`}
              >
                <FaListAlt className="text-lg" />
                {sidebarOpen && <span className="ml-3">Categories</span>}
              </Link>
            </li>
            
            <li>
              <Link 
                to="/users" 
                className={`flex items-center p-3 rounded-lg ${darkMode ? "hover:bg-white hover:text-black" : "hover:bg-black hover:text-white"} transition-colors duration-200`}
              >
                <FaInfoCircle className="text-lg" />
                {sidebarOpen && <span className="ml-3">Account</span>}
              </Link>
            </li>
          </ul>
        </nav>

        <div className={`p-4 ${darkMode ? "border-t border-white" : "border-t border-black"}`}>
          <div className="flex items-center justify-between mb-4">
            {sidebarOpen && <span>Theme</span>}
            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-full ${darkMode ? "bg-white text-black" : "bg-black text-white"}`}
            >
              {darkMode ? <FaSun /> : <FaMoon />}
            </button>
          </div>
          
          {isLoggedIN ? (
            <button
              onClick={handleLogout}
              className={`flex items-center justify-center w-full p-3 rounded-lg 
              ${darkMode ? "bg-white text-black hover:bg-black hover:text-white border border-white" : "bg-black text-white hover:bg-white hover:text-black border border-black"} 
              transition-colors duration-200`}
            >
              <FaSignOutAlt />
              {sidebarOpen && <span className="ml-3">Log Out</span>}
            </button>
          ) : (
            <Link
              to="/login"
              className={`flex items-center justify-center p-3 rounded-lg 
              ${darkMode ? "bg-white text-black hover:bg-black hover:text-white border border-white" : "bg-black text-white hover:bg-white hover:text-black border border-black"} 
              transition-colors duration-200`}
            >
              {sidebarOpen ? "Log In" : <FaSignOutAlt />}
            </Link>
          )}
        </div>
      </aside>


      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <aside //mobile
        className={`fixed inset-y-0 left-0 z-30 w-64 h-screen bg-white shadow-lg transform 
        ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"} 
        transition-transform duration-300 ease-in-out md:hidden ${darkMode ? "bg-black border-r border-white" : "bg-white border-r border-black"}`}
      >
        <div className={`flex items-center justify-between p-4 ${darkMode ? "border-b border-white" : "border-b border-black"}`}>
          <h1 className="text-xl font-bold tracking-wide">Prodify</h1>
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className={`p-2 rounded-full ${darkMode ? "hover:bg-white hover:text-black" : "hover:bg-black hover:text-white"}`}
          >
            <FaTimes />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-2">
          <ul className="space-y-2">
            <li>
              <Link 
                to="/home" 
                className={`flex items-center p-3 rounded-lg ${darkMode ? "hover:bg-white hover:text-black" : "hover:bg-black hover:text-white"} transition-colors duration-200`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <FaHome className="text-lg" />
                <span className="ml-3">Home</span>
              </Link>
            </li>
            
            <li>
              <Link 
                to="/getAllProducts/" 
                className={`flex items-center p-3 rounded-lg ${darkMode ? "hover:bg-white hover:text-black" : "hover:bg-black hover:text-white"} transition-colors duration-200`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <FaBoxOpen className="text-lg" />
                <span className="ml-3">Products</span>
              </Link>
            </li>
            
            <li>
              <Link 
                to="/orders" 
                className={`flex items-center p-3 rounded-lg ${darkMode ? "hover:bg-white hover:text-black" : "hover:bg-black hover:text-white"} transition-colors duration-200`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <FaShoppingCart className="text-lg" />
                <span className="ml-3">Orders</span>
              </Link>
            </li>
            
            <li>
              <Link 
                to="/clients" 
                className={`flex items-center p-3 rounded-lg ${darkMode ? "hover:bg-white hover:text-black" : "hover:bg-black hover:text-white"} transition-colors duration-200`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <FaUsers className="text-lg" />
                <span className="ml-3">Clients</span>
              </Link>
            </li>
            
            <li>
              <Link 
                to="/categories" 
                className={`flex items-center p-3 rounded-lg ${darkMode ? "hover:bg-white hover:text-black" : "hover:bg-black hover:text-white"} transition-colors duration-200`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <FaListAlt className="text-lg" />
                <span className="ml-3">Categories</span>
              </Link>
            </li>
            
            <li>
              <Link 
                to="/users" 
                className={`flex items-center p-3 rounded-lg ${darkMode ? "hover:bg-white hover:text-black" : "hover:bg-black hover:text-white"} transition-colors duration-200`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <FaInfoCircle className="text-lg" />
                <span className="ml-3">Account</span>
              </Link>
            </li>
          </ul>
        </nav>

        <div className={`p-4 ${darkMode ? "border-t border-white" : "border-t border-black"}`}>
          <div className="flex items-center justify-between mb-4">
            <span>Theme</span>
            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-full ${darkMode ? "bg-white text-black" : "bg-black text-white"}`}
            >
              {darkMode ? <FaSun /> : <FaMoon />}
            </button>
          </div>
          
          {isLoggedIN ? (
            <button
              onClick={(e) => {
                handleLogout(e);
                setMobileMenuOpen(false);
              }}
              className={`flex items-center justify-center w-full p-3 rounded-lg 
              ${darkMode ? "bg-white text-black hover:bg-black hover:text-white border border-white" : "bg-black text-white hover:bg-white hover:text-black border border-black"} 
              transition-colors duration-200`}
            >
              <FaSignOutAlt />
              <span className="ml-3">Log Out</span>
            </button>
          ) : (
            <Link
              to="/login"
              className={`flex items-center justify-center p-3 rounded-lg 
              ${darkMode ? "bg-white text-black hover:bg-black hover:text-white border border-white" : "bg-black text-white hover:bg-white hover:text-black border border-black"} 
              transition-colors duration-200`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Log In
            </Link>
          )}
        </div>
      </aside>


      <div className={`flex-1 overflow-x-hidden ${sidebarOpen ? "md:ml-64" : "md:ml-20"}`}>
        <header className={`md:hidden p-4 flex items-center justify-between ${darkMode ? "border-b border-white" : "border-b border-black"}`}>
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className={`p-2 rounded-full ${darkMode ? "hover:bg-white hover:text-black" : "hover:bg-black hover:text-white"}`}
          >
            <FaBars />
          </button>
          <h1 className="text-xl font-bold tracking-wide">Prodify</h1>
          <div className="w-8"></div> 
        </header>

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;