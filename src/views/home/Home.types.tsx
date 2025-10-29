import { Product } from "../../@types/Product";

// Generated with util/create-view.js
export interface HomeProps {};
export interface HomeViewProps {
    products: Product[]
    onProductClick: (productId: string)=>void
};
