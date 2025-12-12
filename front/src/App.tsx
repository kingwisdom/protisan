import { Route, Routes } from 'react-router';
import Landing from './pages/Landing';
import AuthLayout from './components/layouts/AuthLayout';
import Register from './pages/auth/Register';
import BaseLayout from './components/layouts/BaseLayout';
import Login from './pages/auth/Login';
import ListingsPage from './pages/listings/ListingsPage';
import ListingDetail from './pages/listings/ListingDetail';
import SellPage from './pages/sell/SellPage';


function App() {


  return (
    <Routes>
      <Route element={<BaseLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />

        <Route element={<AuthLayout />}>
          <Route path="/listings" element={<ListingsPage />} />
          <Route path="/listing/:slug" element={<ListingDetail />} />
          <Route path="/sell" element={<SellPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App
