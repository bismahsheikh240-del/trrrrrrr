import { lazy, Suspense } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { Toaster } from "sonner";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const Home = lazy(() => import("@/pages/Home"));
const Shop = lazy(() => import("@/pages/Shop"));
const Product = lazy(() => import("@/pages/Product"));
const Cart = lazy(() => import("@/pages/Cart"));
const Checkout = lazy(() => import("@/pages/Checkout"));
const CustomDesign = lazy(() => import("@/pages/CustomDesign"));
const UploadDesign = lazy(() => import("@/pages/UploadDesign"));
const OrderConfirmation = lazy(() => import("@/pages/OrderConfirmation"));

function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl">404</h1>
        <p className="mt-3 text-muted-foreground">This page wandered off the runway.</p>
        <Link to="/" className="mt-6 inline-block bg-ink text-cream px-6 py-3 text-sm uppercase tracking-widest rounded">Go Home</Link>
      </div>
    </div>
  );
}

function PageFallback() {
  return <div className="min-h-[60vh] flex items-center justify-center text-muted-foreground text-sm">Loading…</div>;
}

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<Product />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/custom-design" element={<CustomDesign />} />
              <Route path="/upload-design" element={<UploadDesign />} />
              <Route path="/order-confirmation" element={<OrderConfirmation />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
      <Toaster position="bottom-right" />
    </CartProvider>
  );
}
