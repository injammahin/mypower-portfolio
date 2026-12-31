import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";
import { Layout } from "@/components/site/Layout";
import { SiteProvider } from "@/lib/site";
import Home from "@/pages/Home";

const Products = lazy(() => import("@/pages/Products"));
const Product = lazy(() => import("@/pages/Product"));
const Query = lazy(() => import("@/pages/Query"));
const Batteries = lazy(() => import("@/pages/Batteries"));
const Battery = lazy(() => import("@/pages/Battery"));
const Technology = lazy(() => import("@/pages/Technology"));
const About = lazy(() => import("@/pages/About"));
const Support = lazy(() => import("@/pages/Support"));
const Contact = lazy(() => import("@/pages/Contact"));
const NotFound = lazy(() => import("@/pages/NotFound"));

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SiteProvider>
      <BrowserRouter>
        <Layout>
          <Suspense fallback={<div className="min-h-svh bg-[#060c13]" />}>
            <Routes>
              <Route index element={<Home />} />
              <Route path="products" element={<Products />} />
              <Route path="products/:slug" element={<Product />} />
              <Route path="query" element={<Query />} />
              <Route path="batteries" element={<Batteries />} />
              <Route path="batteries/:slug" element={<Battery />} />
              <Route path="technology" element={<Technology />} />
              <Route path="about" element={<About />} />
              <Route path="support" element={<Support />} />
              <Route path="contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
    </SiteProvider>
  </StrictMode>,
);
