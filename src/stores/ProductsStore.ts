import { create } from "zustand"
import { Product } from "../@types/Product"
import productsAPIService from "../services/ProductsAPIService"
import { RequestError } from "../lib/network/RequestError"

type ProductStore = {
    products: Product[]
    loadProducts: ()=> Promise<void>
}

export const useProductStore = create<ProductStore>((set, get)=>({
    products: [],

    
    loadProducts: async () => {
    //    const [product, loadError] = await productsAPIService.getProducts2()
    //    console.log(product)
       
       const [products, loadError] = await productsAPIService.getProducts()
       if (loadError) {
        throw loadError
       }

       if (products === null) {
        throw RequestError.unexpected
       }

       set({products})

    }
}))