import { useState, useEffect } from "react";
import { getCategories } from "../services/productsService";

function useCategories() {

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    //============== Load categories =================//

    useEffect(() => {

        const loadCategories = async () => {

            try {

                const data = await getCategories();

                setCategories(data);

            } catch (error) {

                setError(error.message);

            } finally {

                setLoading(false);

            }
        };

        loadCategories();

    }, []);


    return {
        categories,
        loading,
        error
    };
}

export default useCategories;