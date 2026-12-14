const API_URL = "https://dummyjson.com/products";

export async function getProducts() {
    const response = await fetch(API_URL + "?limit=100");

    if(!response.ok){
        throw new Error("Unable to load products");
    }

    const data = await response.json();

    return data.products;
    
}

//============== Get product categories =================//
export async function getCategories() {
    const response = await fetch(API_URL + "/categories");
    
    if(!response.ok) {
        throw new Error("Unable to load categories")
    }

    const data = await response.json();

    return data;
}