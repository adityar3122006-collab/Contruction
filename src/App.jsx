
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import ScrollToTop from './Components/ScrollToTop';

import Header from './Components/Header';
import Footer from './Components/Footer';

import Home from './Components/Home';
import About from './Components/About';
import Services from './Components/Services';
import Blogs from './Components/Blogs';
import Contact from './Components/Contact';

import AdminLogin from './Pages/admin/AdminLogin';
import AdminDashboard from './Pages/admin/AdminDashboard';
import ContactEnquiries from './Pages/admin/ContactEnquiries';
import AdminProtectedRoute from './Pages/admin/AdminProtectedRoute';
import ManageBlogs from './Pages/admin/ManageBlogs';

import UserRegister from './Pages/user/UserRegister';
import UserLogin from './Pages/user/UserLogin';
import UserDashboard from './Pages/user/UserDashboard';
import UserProtectedRoute from './Pages/user/UserProtectedRoute';

function WebsiteLayout() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        {/* Admin Routes */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        <Route element={<AdminProtectedRoute />}>
          <Route
            path="/admin/dashboard"
            element={<AdminDashboard />}
          />

          <Route
            path="/admin/enquiries"
            element={<ContactEnquiries />}
          />
        </Route>

        <Route
          path="/admin/blogs"
          element={<ManageBlogs />}
        />

        {/* Customer Routes */}
        <Route
          path="/user/register"
          element={<UserRegister />}
        />

        <Route
          path="/user/login"
          element={<UserLogin />}
        />

        <Route element={<UserProtectedRoute />}>
          <Route
            path="/user/dashboard"
            element={<UserDashboard />}
          />
        </Route>

        {/* Public Website Routes */}
        <Route
          path="/*"
          element={<WebsiteLayout />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
