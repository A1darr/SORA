import { Route, Routes, Navigate, Outlet } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import { Loader } from '../components/common/UI'
import { useAuth } from '../context/AuthContext'
import Home from '../pages/Home'
import Products, { Favorites } from '../pages/Products'
import ProductDetails, { NotFound } from '../pages/ProductDetails'
import Cart from '../pages/Cart'
import RegisterForm from '../components/forms/RegisterForm'
import Profile, { Dashboard, Orders, Planner, Settings } from '../pages/Profile'
import Builder from '../pages/FormBuilder'
import UsersPage, { UserDetails } from '../pages/UsersPage'
import { About, Delivery } from '../pages/Info'
import Whitepace from '../components/whitepace/Whitepace'
function ProtectedRoute() {
  const { user, ready } = useAuth()
  if (!ready) return <Loader />
  return user ? <Outlet /> : <Navigate to="/login" replace />
}
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/whitepace" element={<Whitepace />} />
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="delivery" element={<Delivery />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:id" element={<ProductDetails />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="cart" element={<Cart />} />
        <Route path="login" element={<RegisterForm key="login" />} />
        <Route path="register" element={<RegisterForm key="register" register />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="users/:id" element={<UserDetails />} />
        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<Profile />}>
            <Route index element={<Dashboard />} />
            <Route path="orders" element={<Orders />} />
            <Route path="settings" element={<Settings />} />
            <Route path="tasks" element={<Planner />} />
            <Route path="builder" element={<Builder />} />
          </Route>
        </Route>
        <Route path="404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
