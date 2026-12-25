import { lazy, Suspense } from "react";
import  { Routes, Route } from "react-router-dom";

import MainLayout from "@/components/layout/MainLayout";
import NotFoundPage from "@/pages/NotFoundPage";

const DashboardPage = lazy(() => import("@/features/dashboard/pages/DashboardPage"));
const ProductsPage = lazy(() => import("@/features/products/pages/ProductPage.page"));
const CreateProductPage = lazy(() => import("@/features/products/pages/CreateProductPage"));
const EditProductPage = lazy(() => import("@/features/products/pages/EditProductPage"));
const ProductDetailsPage = lazy(() => import("@/features/products/pages/ProductDetailsPage"));
const CartPage = lazy(() => import("@/features/cart/pages/CartPage"));
const WishlistPage = lazy(() => import("@/features/wishlist/pages/WishlistPage"));

const RouteLoader = () => {
    return (
        <div
            role="status"
            aria-live="polite"
            className="flex items-center justify-center h-screen"
        >
            <p className="text-center text-gray-500">Loading...</p>
        </div>
    )
}

const AppRoutes = () => {
    return (
        <Suspense fallback={<RouteLoader />}>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<DashboardPage />} />
                    <Route path="/products" element={<ProductsPage />} />
                    <Route path="/products/new" element={<CreateProductPage />} />
                    <Route path="/products/:id/edit" element={<EditProductPage />} />
                    <Route path="/products/:id" element={<ProductDetailsPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/wishlist" element={<WishlistPage />} />
                </Route>

                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    )
};

export default AppRoutes;