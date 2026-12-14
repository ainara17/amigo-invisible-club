import { useState } from "react";

function useProductFilters(products) {

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [maxPrice, setMaxPrice] = useState("");
    const [sortBy, setSortBy] = useState("default");

    const [recommendedCategories, setRecommendedCategories] = useState([]);
    const [recommendedInterests, setRecommendedInterests] = useState([]);
    const [isRecommendationActive, setIsRecommendationActive] = useState(false);


    //============== Filter products =================//

    const filteredProducts = products.filter((product) => {

        const matchesSearch = product.title
            .toLowerCase()
            .includes(search.trim().toLowerCase());

        const matchesCategory =
            category === "all" || product.category === category;

        const matchesPrice =
            maxPrice === "" || product.price <= Number(maxPrice);


        //============== Match recommended categories =================//

        const matchesRecommendedCategory =
            recommendedCategories.includes(product.category);


        //============== Match custom interests =================//

        const productText = [
            product.title,
            product.description,
            product.category.replaceAll("-", " "),
            ...(product.tags || [])
        ].join(" ").toLowerCase();

        const matchesCustomInterests = recommendedInterests.some(
            (interest) => productText.includes(
                interest.trim().toLowerCase()
            )
        );


        //============== Check recommendation matches =================//

        const hasInterests =
            recommendedCategories.length > 0 ||
            recommendedInterests.length > 0;

        const matchesRecommendation =
            !isRecommendationActive ||
            !hasInterests ||
            matchesRecommendedCategory ||
            matchesCustomInterests;


        return (
            matchesSearch &&
            matchesCategory &&
            matchesPrice &&
            matchesRecommendation
        );

    });


    //============== Sort products =================//

    if (sortBy === "price-asc") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "price-desc") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    if (sortBy === "rating") {
        filteredProducts.sort((a, b) => b.rating - a.rating);
    }


    //============== Clear recommendations =================//

    const clearRecommendations = () => {

        setRecommendedCategories([]);
        setRecommendedInterests([]);
        setIsRecommendationActive(false);

    };


    //============== Reset filters =================//

    const resetFilters = () => {

        setSearch("");
        setCategory("all");
        setMaxPrice("");
        setSortBy("default");

        clearRecommendations();

    };


    return {
        search,
        setSearch,
        category,
        setCategory,
        maxPrice,
        setMaxPrice,
        sortBy,
        setSortBy,
        recommendedCategories,
        setRecommendedCategories,
        recommendedInterests,
        setRecommendedInterests,
        isRecommendationActive,
        setIsRecommendationActive,
        clearRecommendations,
        filteredProducts,
        resetFilters
    };
}

export default useProductFilters;