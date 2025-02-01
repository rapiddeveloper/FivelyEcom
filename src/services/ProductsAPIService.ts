  import { LookupTable } from "../@types/AppData";
import { CartItem } from "../@types/Cart";
import { DataObj } from "../@types/Misc";
import { Product } from "../@types/Product";
 import { RequestConfig } from "../@types/RequestConfig";
import { ResultType } from "../@types/Result";
import APIConstants from "../constants/APIConstants";
import { AuthenticationController } from "../lib/authentication/AuthenticationController";
import HTTPClient from "../lib/network/HTTPClient";
import { RequestError } from "../lib/network/RequestError"
import { KeyConversionStrategy, RequestMethod } from "../lib/network/RequestMethod";
 

export enum SearchFilter {
  category = "category",
  subcategory = "subcategory",
  
  textQuery = "textQuery",
  
  plating = "plating",
  size = "size",
  price = "price"
  
}

class ProductsAPIService extends HTTPClient {
    static shared = new ProductsAPIService()
    readonly productsPerPage = 10

    async getLookupTables(): Promise<[LookupTable[] | null, RequestError | null]> {

 
       const lookupTablesURL = new URL(`${APIConstants.supabaseAPIBaseURL}/rest/v1/lookup_tables`)

        // headers
        const headers: {[key: string]: string}  = {
          'apikey': AuthenticationController.supabaseAPIKey
        }
       // params
       const params: {[key: string]: string} = {
        "select":
        "*,categories_details(*),accessories_details(*),colors_details(*),sizes_details(*),subcategories_details(*),price_ranges_details(*)"
       }

       const config: RequestConfig = {
          headers,
          params,
          method: RequestMethod.GET
       }

       // Make request

       const result = await this.sendRequest<LookupTable[]>(lookupTablesURL, config)
      
        if (result.type === ResultType.Success) {
            return [result.value, null]
        } else {
            return [null, result.error]
        }
     }

    async getProducts(filters?: Map<SearchFilter, string[]>, productIdx?: number): Promise<[Product[] | null, RequestError | null]> {
       
          const productURL = new URL(`${APIConstants.supabaseAPIBaseURL}/rest/v1/product`);
          
       
         // Seatup Headers
         const headers: {[key: string]: string} = {}
         headers["apiKey"] = AuthenticationController.supabaseAPIKey
         headers["Prefer"] = "return=representation"
         headers["Range"] = `${productIdx ?? 0}-${this.productsPerPage-1}`
         
         if (productIdx && productIdx > 0) {
             headers["Range"] = `${productIdx}-${productIdx + this.productsPerPage-1}`
        }
        
        // Setup params
        let defaultFilters = new Map<string, string>([
          ["select", "*,product_details(*)"],
          ["product_details.is_available", "eq.true"],
          ["is_published", `eq.true`],
        ]);
        if (filters) {
          this.updateFilters(defaultFilters, filters)
         
        }
        let params = Object.fromEntries(defaultFilters)
         params["order"] = `lastupdated.desc`
        

          // Put it all together in a config
          let config: RequestConfig = {
             method: RequestMethod.GET,
             headers,
             params,
             keyConversionStrategy: KeyConversionStrategy.SnakeToCamelCase
          }

          // Make request
            const result = await this.sendRequest<Product[]>(productURL, config)
            
            if (result.type === ResultType.Success) {
                return [result.value, null]
            } else {
                return [null, result.error]
            }
        
    }

    private updateFilters(filters:  Map<string, string>, userFilters: Map<SearchFilter, string[]>) {
      let valuesList = "";
      for (let [key, value] of userFilters.entries()) {
        if (key === SearchFilter.subcategory && value.length > 0) {
          const valuesList = "(" + value.join(",") + ")";
          filters.set("subcategory_id", `in.${valuesList}`);
        } else if (key === SearchFilter.plating && value.length > 0) {
          valuesList = "(" + value.join(",") + ")";
          filters.set(
            "or",
            `(colors->>color1.in.${valuesList},colors->>color2.in.${valuesList},colors->>color3.in.${valuesList},colors->>color4.in.${valuesList},colors->>color5.in.${valuesList})`
          );
        } else if (key === SearchFilter.size && value.length > 0) {
          valuesList = "(" + value.join(",") + ")";
          filters.set(
            "or",
            `(sizes->>size1.in.${valuesList},sizes->>size2.in.${valuesList},sizes->>size3.in.${valuesList},sizes->>size4.in.${valuesList},sizes->>size5.in.${valuesList},sizes->>size6.in.${valuesList})`
          );
        } else if (key === SearchFilter.price && value.length > 0 ) {
          //
          valuesList =`(selling_price.gte.${value[0]})`
          if (value.length === 2) {
            valuesList =`(selling_price.gte.${value[0]},selling_price.lte.${value[1]})`
          }
          filters.set(
            "select",
            `*,product_details!inner(*)`
          );
          
          filters.set(
            "product_details.and",
            
            `${valuesList}`
          );
        } else if (key === SearchFilter.textQuery && value.length > 0) {
          filters.set("fts", `wfts.${value[0]}`)
        }
      }
    }

    async getVariantsDetails( cartItemsData: CartItem[]): Promise<[Product[] | null, RequestError | null]> {

      if (cartItemsData.length === 0) {
        return [null, RequestError.unexpected()]
      }
       

      
       const productDetailsURL = new URL(`${APIConstants.supabaseAPIBaseURL}/rest/v1/product`)
 
       // params
       const variantIdsList = cartItemsData.map(cartItem => cartItem.variantId)
       const productIdsList = cartItemsData.map(cartItem => cartItem.productId)

       const params: DataObj = {
          "select": "*,product_details(*)",
          "product_details.is_available": "eq.true",
          "product_details.product_detail_id": `in.(${variantIdsList.join(",")})`, 
          "product_id": `in.(${productIdsList.join(",")})`
       }

       // headers
       const headers: DataObj = {
         "apikey": APIConstants.supabaseAPIKey,
         "Authorization": `Bearer ${APIConstants.supabaseAPIKey}`
       }

       const requestConfig: RequestConfig = {
         headers,
         params,
         method: RequestMethod.GET,
         keyConversionStrategy: KeyConversionStrategy.SnakeToCamelCase
       }
       
       const result = await this.sendRequest<Product[]>(productDetailsURL, requestConfig)
       if (result.type === ResultType.Success) {
         return [result.value, null]
       }

       return [null, result.error]
       
    }

    async getProducts2(): Promise<[Product[] | null, Error | null]> {
       
       const baseUrl = "https://drqpobiziyoxsgfjvela.supabase.co"
       const enpointUrl = new URL(`${baseUrl}/rest/v1/product`)

       const headers: {[k: string]: any} = {
           "apikey": AuthenticationController.supabaseAPIKey
       }

       //const params: {[k: string]: string} = {}


        
       
       const response = await fetch(enpointUrl, {
        headers, 
        method: 'GET'
       })
       
       if (response.ok) {
         let data =  await response.json() as Product[]
         console.log(data)
         return [data as Product[], null]
       } 
       return [ null, new Error("Unexpected Error occured")]
       
    }
}

const productsAPIService = ProductsAPIService.shared
export default productsAPIService
