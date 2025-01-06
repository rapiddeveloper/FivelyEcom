import camelcaseKeys from "camelcase-keys";
import { Product } from "./@types/Product";

/*
const snakeToCamel = (str) => str.replace(/_([a-z])/g, (_, char) => char.toUpperCase());

const deepTransformKeys = (obj: unknown): Product  => {
    if (Array.isArray(obj)) {
        return obj.map(deepTransformKeys);
    } else if (typeof obj === 'object' && obj !== null) {
        return Object.entries(obj).reduce((acc, [key, value]) => {
            acc[snakeToCamel(key)] = deepTransformKeys(value);
            return acc;
        }, {});
    }
    return obj;
};*/

const product: any[] = [
    {
        "created_at": "2023-08-21T17:56:19.199878+00:00",
        "title": "Abeni Long Earrings",
        "stock_quantity": 0,
        "selling_price": 0,
        "wholesale_cost": 20,
        "description": "Abeni long earrings is a light weight bold and unique master piece. Perfect accessory to compliment your dressing.\nJewelry is coated with 18kt Italian yellow gold.\nAll jewelry is nickel free, light weight, skin friendly, non-tarnish and goldsmith compliant.\nLuxury at a price you will love.",
        "notes": "",
        "lastupdated": "2023-08-21T17:56:19.199878+00:00",
        "retail_price": -1,
        "avg_rating": null,
        "inventory_id": "1a60c114-7a8f-48ce-bda8-488bcddf6ff2",
        "tag_id": null,
        "category_id": "ed348275-76e6-4967-b5d8-c625e1b8402d",
        "subcategory_id": "fe19b1ab-2a67-42d5-93e6-b21adb93c972",
        "colors": {
            "color1": "7e97e6ab-29d8-4af3-a32d-858c615858b2"
        },
        "sizes": {
            "size1": "2da33760-0e00-4afd-9419-9f366bcc7018"
        },
        "photos": {
            "photo1": {
                "url": "",
                "public_id": ""
            },
            "photo2": {
                "url": "",
                "public_id": ""
            },
            "photo3": {
                "url": "",
                "public_id": ""
            },
            "photo4": {
                "url": "",
                "public_id": ""
            }
        },
        "accessories": {
            "accessory1": "d296a7bc-a685-4c50-ada1-c076188aed7b"
        },
        "product_id": "d1b1f15b-55f4-4c19-92d2-5939df3d1147",
        "is_published": true,
        "review_count": 0,
        "fts": "'18kt':23 'abeni':1,49 'accessori':14 'bold':8 'coat':21 'compliant':41 'compliment':16 'dress':18 'earring':3,51 'free':31 'friend':35 'gold':26 'goldsmith':40 'italian':24 'jewelri':19,28 'light':6,32 'long':2,50 'love':48 'luxuri':42 'master':11 'nickel':30 'non':37 'non-tarnish':36 'perfect':13 'piec':12 'price':45 'skin':34 'tarnish':38 'uniqu':10 'weight':7,33 'yellow':25",
        "product_details": [
            {
                "photos": {
                    "photo1": {
                        "url": "https://res.cloudinary.com/prettycharm/image/upload/q_30,f_webp/v1692640661/inventories/1a60c114-7a8f-48ce-bda8-488bcddf6ff2/d1b1f15b-55f4-4c19-92d2-5939df3d1147/variants/ef53bdb2-7d06-4f44-ab25-8d8285f1c920/photos/photo1.webp",
                        "public_id": "inventories/1a60c114-7a8f-48ce-bda8-488bcddf6ff2/d1b1f15b-55f4-4c19-92d2-5939df3d1147/variants/ef53bdb2-7d06-4f44-ab25-8d8285f1c920/photos/photo1"
                    }
                },
                "size_id": "2da33760-0e00-4afd-9419-9f366bcc7018",
                "color_id": "7e97e6ab-29d8-4af3-a32d-858c615858b2",
                "discount": 0,
                "coupon_id": null,
                "created_at": "2023-08-21T17:56:49.924351+00:00",
                "product_id": "d1b1f15b-55f4-4c19-92d2-5939df3d1147",
                "inventory_id": "1a60c114-7a8f-48ce-bda8-488bcddf6ff2",
                "is_available": true,
                "discount_info": {
                    "value": 34,
                    "coupon_id": null,// "prettycharm-sales",
                    "redeem_by": 1721429940,
                    "percent_off": 15
                },
                "selling_price": 40,
                "stock_quantity": 2,
                "product_detail_id": "ef53bdb2-7d06-4f44-ab25-8d8285f1c920"
            }
        ]
    }]

export const previewProducts = camelcaseKeys(product, {deep: true}) as Product[]
