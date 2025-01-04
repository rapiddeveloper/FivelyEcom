 import { DataObj } from "./Misc";
import { DiscountInfo, Photo, Product } from "./Product";
 
export interface CartItem {
    productId: string
    variantId: string
    quantity: number
  }

  export interface CheckoutItem {
    productId: string;
     product: Product;
    quantity: number;
    selectedPlating: DataObj;
    selectedQuantity: number;
    selectedSize: DataObj;
    productDetailId: string;
    sellingPrice: number;
    photos: { photo1: Photo };
    discountInfo: DiscountInfo | null
  }

  export interface CheckoutSessionDetails {
    session: CheckoutSession
  }

  interface CheckoutSession {
    id: string
    url: string
  }