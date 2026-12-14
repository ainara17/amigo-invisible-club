import { Star } from "lucide-react";
import formatPrice from "../../../utils/formatPrice";
import styles from "./ProductCard.module.css";

function ProductCard({ product }) {

    const category = product.category.replaceAll("-", " ");

    return (
        <article className={styles.card}>

            {/*============== Product image =================*/}

            <div className={styles.imageContainer}>

                <img
                    src={product.thumbnail}
                    alt={product.title}
                    loading="lazy"
                    className={styles.image}
                />

            </div>


            {/*============== Product information =================*/}

            <div className={styles.information}>

                <p className={styles.category}>
                    {category}
                </p>

                <h3 className={styles.title}>
                    {product.title}
                </h3>

                <div className={styles.details}>

                    <p className={styles.price}>
                        {formatPrice(product.price)}
                    </p>

                    <div className={styles.rating}>
                        <Star size={16} />
                        <span>{product.rating.toFixed(1)}</span>
                    </div>

                </div>

            </div>

        </article>
    );
}

export default ProductCard;