import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductList from './pages/ProductList.jsx';
import Layout from "./components/Layout";
import ProductAdd from './pages/ProductAdd';
import LoginPage from './pages/loginPage';
import Register from './pages/register';
import Home from "./pages/home.jsx";
import Update from './pages/update';
import Orders from './pages/orders.jsx';
import OrderAdd from './pages/OrderAdd.jsx';
import Users from "./pages/users.jsx";  
import ClientAdd from './pages/clientAdd.jsx'
import ClientUpdate from './pages/clientupdate.jsx'
import ClientList from './pages/clientslist.jsx'
import CategoryList from './pages/CategoryList';
import CategoryAdd from './pages/categoryadd';
import CategoryUpdate from './pages/categoryupdate';

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Layout />}>

          <Route index element={<ProductList />} />

          <Route path="home" element={<Home />} />
          <Route path="users" element={<Users />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<Register />} />
          <Route path="getAllProducts" element={<ProductList />} />
          <Route path="addproduct" element={<ProductAdd />} />
          <Route path="update/:id" element={<Update />} />
          <Route path="orders" element={<Orders />} />
   
          <Route path="clients" element={<ClientList />} />
          <Route path="clients/add" element={<ClientAdd />} />
          <Route path="clients/update/:id" element={<ClientUpdate />} />
          
    
          <Route path="categories" element={<CategoryList />} />
          <Route path="categories/add" element={<CategoryAdd />} />
          <Route path="categories/update/:id" element={<CategoryUpdate />} />
          

          <Route path="createorder" element={<OrderAdd />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;