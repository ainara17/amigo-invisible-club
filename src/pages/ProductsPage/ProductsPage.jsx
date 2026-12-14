import { useDraw } from "../../context/DrawContext";

import useProducts from "../../hooks/useProducts";
import useCategories from "../../hooks/useCategories";
import useProductFilters from "../../hooks/useProductFilters";

import ProductCard from "../../components/products/ProductCard/ProductCard";
import ProductFilters from "../../components/products/ProductFilters/ProductFilters";
import RecipientPanel from "../../components/products/RecipientPanel/RecipientPanel";


import productsBanner from "../../assets/products-banner.png";
import styles from "./ProductsPage.module.css";

function ProductsPage() {

    //============== Load products and categories =================//

    const { products, loading, error } = useProducts();

    const {
        categories,
        error: categoriesError
    } = useCategories();


    //============== Draw context =================//

    const {
        draw,
        activeRecipientId,
        setActiveRecipientId
    } = useDraw();


    //============== Find active recipient =================//

    const recipient = draw.participants.find(
        (participant) => participant.id === activeRecipientId
    );


    //============== Product filters =================//

    const {
        search,
        setSearch,
        category,
        setCategory,
        maxPrice,
        setMaxPrice,
        sortBy,
        setSortBy,
        setRecommendedCategories,
        setRecommendedInterests,
        isRecommendationActive,
        setIsRecommendationActive,
        clearRecommendations,
        filteredProducts,
        resetFilters
    } = useProductFilters(products);


    //============== Clear active recipient =================//

    const handleClearRecipient = () => {

        setActiveRecipientId(null);
        resetFilters();

    };


    //============== Apply personalized recommendations =================//

    const handleRecommend = () => {

        if (!recipient) return;

        resetFilters();

        setMaxPrice(String(draw.budget));
        setRecommendedCategories(recipient.interests);
        setRecommendedInterests(recipient.customInterests);
        setIsRecommendationActive(true);

    };


    //============== Explore alternative gifts =================//

    const handleExploreBudget = () => {

        resetFilters();
        setMaxPrice(String(draw.budget));

    };


    return (
        <>
            {/*============== Page banner =================*/}

            <header className={styles.header}>

                <img
                    src={productsBanner}
                    alt=""
                    className={styles.bannerImage}
                />

                <div className={styles.overlay}></div>

                <div className={styles.headerContent}>

                    <p className={styles.eyebrow}>
                        A little Christmas inspiration
                    </p>

                    <h1>Find the perfect gift</h1>

                    <p className={styles.description}>
                        Thoughtful ideas for the people who make
                        Christmas special.
                    </p>

                </div>

            </header>

            <div className={styles.page}>


                {/*============== Loading state =================*/}

                {loading && (
                    <p className={styles.message} role="status">
                        Loading gift ideas...
                    </p>
                )}


                {/*============== Error state =================*/}

                {error && (
                    <p className={styles.error} role="alert">
                        {error}
                    </p>
                )}


                {/*============== Product catalog =================*/}

                {!loading && !error && (

                    <div
                        className={
                            recipient
                                ? styles.catalogLayout + " " + styles.withRecipient
                                : styles.catalogLayout
                        }
                    >

                        {/*============== Active recipient =================*/}

                        {recipient && (

                            <RecipientPanel
                                recipient={recipient}
                                budget={draw.budget}
                                onClear={handleClearRecipient}
                                onRecommend={handleRecommend}
                            />

                        )}


                        {/*============== Catalog content =================*/}

                        <section className={styles.catalog}>

                           
                            {/*============== Product filters =================*/}

                            {categoriesError && (
                                <p role="alert">{categoriesError}</p>
                            )}

                            <ProductFilters
                                categories={categories}
                                search={search}
                                setSearch={setSearch}
                                category={category}
                                setCategory={setCategory}
                                maxPrice={maxPrice}
                                setMaxPrice={setMaxPrice}
                                sortBy={sortBy}
                                setSortBy={setSortBy}
                                resetFilters={resetFilters}
                            />


                            {/*============== Active recommendations =================*/}

                            {recipient && isRecommendationActive && (

                                <div className={styles.recommendationNotice}>

                                    <p>
                                        Showing personalized gift ideas for {recipient.name}.
                                    </p>

                                    <button
                                        type="button"
                                        onClick={clearRecommendations}
                                    >
                                        Clear recommendations
                                    </button>

                                </div>

                            )}


                            {/*============== Empty results =================*/}

                            {filteredProducts.length === 0 && (

                                <div className={styles.emptyState}>

                                    {isRecommendationActive ? (

                                        <>

                                            <h3>No matching gift ideas</h3>

                                            <p>
                                                We couldn't find gifts matching the
                                                recipient's interests and current filters.
                                                Try exploring other gifts within your budget.
                                            </p>

                                            <button
                                                type="button"
                                                onClick={handleExploreBudget}
                                            >
                                                Explore gifts within budget
                                            </button>

                                        </>

                                    ) : (

                                        <>

                                            <h3>No gifts found</h3>

                                            <p>
                                                No gifts match your current filters.
                                            </p>

                                            <button
                                                type="button"
                                                onClick={resetFilters}
                                            >
                                                Reset filters
                                            </button>

                                        </>

                                    )}

                                </div>

                            )}


                            {/*============== Filtered products =================*/}

                            {filteredProducts.length > 0 && (

                                <div className={styles.productsGrid}>

                                    {filteredProducts.map((product) => (

                                        <ProductCard
                                            key={product.id}
                                            product={product}
                                        />

                                    ))}

                                </div>

                            )}

                        </section>

                    </div>

                )}

            </div>
        </>
    );
}

export default ProductsPage;