import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ui/ScrollToTop";
import PublicLayout from "./components/layout/PublicLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Faq from "./pages/Faq";
import CategoryPage from "./pages/CategoryPage";
import ProductPage from "./pages/ProductPage";
import BlogList from "./pages/BlogList";
import BlogPost from "./pages/BlogPost";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

import AdminLayout from "./admin/layout/AdminLayout";
import ProtectedRoute from "./admin/layout/ProtectedRoute";
import Login from "./admin/pages/Login";
import Dashboard from "./admin/pages/Dashboard";
import Categories from "./admin/pages/Categories";
import Products from "./admin/pages/Products";
import HeroSlides from "./admin/pages/HeroSlides";
import Testimonials from "./admin/pages/Testimonials";
import Clients from "./admin/pages/Clients";
import Faqs from "./admin/pages/Faqs";
import Blog from "./admin/pages/Blog";
import PagesAdmin from "./admin/pages/PagesAdmin";
import Enquiries from "./admin/pages/Enquiries";
import Settings from "./admin/pages/Settings";
import Users from "./admin/pages/Users";

function ComingSoon() {
  return <p className="text-sm text-gray-500">This section is coming soon.</p>;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="faq" element={<Faq />} />
        <Route path="products/:categorySlug" element={<CategoryPage />} />
        <Route path="products/:categorySlug/:productSlug" element={<ProductPage />} />
        <Route path="blog" element={<BlogList />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="admin/login" element={<Login />} />
      <Route
        path="admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route
          path="categories"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <Categories />
            </ProtectedRoute>
          }
        />
        <Route
          path="hero-slides"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <HeroSlides />
            </ProtectedRoute>
          }
        />
        <Route
          path="clients"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <Clients />
            </ProtectedRoute>
          }
        />
        <Route
          path="testimonials"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <Testimonials />
            </ProtectedRoute>
          }
        />
        <Route path="blog" element={<Blog />} />
        <Route path="faqs" element={<Faqs />} />
        <Route
          path="pages"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <PagesAdmin />
            </ProtectedRoute>
          }
        />
        <Route
          path="enquiries"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <Enquiries />
            </ProtectedRoute>
          }
        />
        <Route
          path="settings"
          element={
            <ProtectedRoute roles={["ADMIN"]}>
              <Settings />
            </ProtectedRoute>
          }
        />
        <Route
          path="users"
          element={
            <ProtectedRoute roles={["SUPER_ADMIN"]}>
              <Users />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<ComingSoon />} />
      </Route>
      </Routes>
    </>
  );
}

export default App;
