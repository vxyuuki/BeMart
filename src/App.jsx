import { Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import TrendingProducts from "./sections/TrendingProducts";
import Categories from "./sections/Categories";
import Products from "./sections/Products";
import Testimonials from "./sections/Testimonials";
import WhyChooseUs from "./sections/WhyChooseUs";
import FAQ from "./sections/FAQ";
import Footer from "./sections/Footer";

import ArticlesIndex from "./pages/ArticlesIndex";
import ArticleDetail from "./pages/ArticleDetail";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <TrendingProducts />
              <Categories />
              <Products />
              <WhyChooseUs />
              <Testimonials />
              <FAQ />
              <Footer />
            </>
          }
        />

        <Route path="/artikel" element={<ArticlesIndex />} />
        <Route path="/artikel/:slug" element={<ArticleDetail />} />
      </Routes>
      <ScrollToTop />
    </>
  );
}

export default App;
