import { Search, RotateCcw } from "lucide-react";
import styles from "./ProductFilters.module.css";

function ProductFilters({
    categories,
    search,
    setSearch,
    category,
    setCategory,
    maxPrice,
    setMaxPrice,
    sortBy,
    setSortBy,
    resetFilters
}) {

    return (
        <section className={styles.filters}>

            {/*============== Search =================*/}

            <div className={styles.filterGroup}>

                <label htmlFor="search">
                    Search gifts
                </label>

                <div className={styles.searchInput}>

                    <Search size={18} />

                    <input
                        id="search"
                        type="search"
                        placeholder="Find a gift..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />

                </div>

            </div>


            {/*============== Category filter =================*/}

            <div className={styles.filterGroup}>

                <label htmlFor="category">
                    Category
                </label>

                <select
                    id="category"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                >

                    <option value="all">
                        All categories
                    </option>

                    {categories.map((category) => (

                        <option
                            key={category.slug}
                            value={category.slug}
                        >
                            {category.name}
                        </option>

                    ))}

                </select>

            </div>


            {/*============== Price filter =================*/}

            <div className={styles.filterGroup}>

                <label htmlFor="maxPrice">
                    Maximum price ($)
                </label>

                <input
                    id="maxPrice"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Any price"
                    value={maxPrice}
                    onChange={(event) => setMaxPrice(event.target.value)}
                />

            </div>


            {/*============== Product sorting =================*/}

            <div className={styles.filterGroup}>

                <label htmlFor="sortBy">
                    Sort by
                </label>

                <select
                    id="sortBy"
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value)}
                >

                    <option value="default">Default</option>
                    <option value="price-asc">Price: Low to high</option>
                    <option value="price-desc">Price: High to low</option>
                    <option value="rating">Highest rated</option>

                </select>

            </div>


            {/*============== Reset filters =================*/}

            <button
                type="button"
                className={styles.resetButton}
                onClick={resetFilters}
            >
                <RotateCcw size={16} />
                Reset
            </button>

        </section>
    );
}

export default ProductFilters;