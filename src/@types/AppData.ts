export interface ColorDetails {
    color_id: string;
    color_title: string;
    color_value: ColorValue;
    lookup_table_id: number;
  }
  
  interface ColorValue {
    r: string;
    g: string;
    b: string;
  }
  
  export interface AccessoryDetails {
    accessory_id: string;
    accessory_title: string;
    lookup_table_id: number;
  }
  
  export interface SizeDetails {
    size_id: string;
    size_title: string;
    lookup_table_id?: number;
    count: number
  }
  
  export interface CategoryDetails {
    category_id: string;
    category_title: string;
    lookup_table_id: number;
  }
  
  export interface SubcategoryDetails {
    subcategory_id: string;
    category_id: string;
    subcategory_title: string;
    lookup_table_id: number;
    count: number
  }
  
  export interface PricesRangeDetails {
    id: number;
    range: number[];
    lookup_table_id: number;
  }
  
  export interface DCMenuItem {
    id: string;
    title: string;
  }


  export interface LookupTable {
    lookup_table_id: number;
    title: string;
    categories_details: CategoryDetails[];
    accessories_details: AccessoryDetails[];
    colors_details: ColorDetails[];
    sizes_details: SizeDetails[];
    subcategories_details: SubcategoryDetails[];
    price_ranges_details: PricesRangeDetails[];
  }
  

export interface LookupTables {
  //   lookup_table_id: number;
  // title: string;
  // categories_details: CategoryDetails[];
  // accessories_details: AccessoryDetails[];
  // colors_details: ColorDetails[];
  // sizes_details: SizeDetails[];
  // subcategories_details: SubcategoryDetails[];
  // price_ranges_details: PricesRangeDetails[];
    category:  CategoryDetails[];
    color: ColorDetails[];
    accessory: AccessoryDetails[];
    size: SizeDetails[];
    priceRanges: PricesRangeDetails[]
    subcategory: Map<string, SubcategoryDetails[]>;
  }

  export enum LookupTableKind {
    category = "category",
    color = "color",
    size = "size",
    accessory = "accessory",
    subcategory = "subcategory",
    price = "price"
  }