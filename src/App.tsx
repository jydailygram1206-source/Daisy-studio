/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Category from './pages/Category';
import ProductDetail from './pages/ProductDetail';
import UploadProduct from './pages/UploadProduct';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import MyPage from './pages/MyPage';
import PopularItems from './pages/PopularItems';
import Idol from './pages/Idol';
import TagList from './pages/TagList';
import BrandList from './pages/BrandList';
import { AppProvider } from './context/AppContext';

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="category/:id" element={<Category />} />
            <Route path="product/:id" element={<ProductDetail />} />
            <Route path="upload" element={<UploadProduct />} />
            <Route path="edit/:id" element={<UploadProduct />} />
            <Route path="tag/:tag" element={<TagList />} />
            <Route path="brand/:brand" element={<BrandList />} />
            <Route path="admin" element={<AdminDashboard />} />
            <Route path="login" element={<Login />} />
            <Route path="mypage" element={<MyPage />} />
            <Route path="popular" element={<PopularItems />} />
            <Route path="idol" element={<Idol />} />
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  );
}
