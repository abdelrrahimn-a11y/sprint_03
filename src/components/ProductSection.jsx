import products from '../data/products.js';
import ProductCard from './ProductCard.jsx';
export default function ProductSection() {
 return <section className="products-section">
    <div className="section-heading">
        <div><p className="eyebrow">CURATED FOR YOU</p><h1>Featured products<span>.</span></h1>
        <p className="section-description">Everyday tech and accessories for your desk and bag.</p></div>
        <p className="product-count">{products.length} PRODUCTS</p>
        </div>{products.length > 0 ? 
        <div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product}/>)}</div> : 
        <div className="empty-state"><h2>No products available</h2><p>Please check back later for new arrivals.</p></div>}</section>;
}