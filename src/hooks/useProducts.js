import { useState, useEffect } from "react";
import { getProducts } from "../services/productsService";

function useProducts() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    //============== Load products =================//

    useEffect(() => {

        const loadProducts = async () => {

            try {

                const data = await getProducts();

                setProducts(data);

            } catch (error) {

                setError(error.message);

            } finally {

                setLoading(false);

            }
        };

        loadProducts();

    }, []);


    return {
        products,
        loading,
        error
    };
}

export default useProducts;