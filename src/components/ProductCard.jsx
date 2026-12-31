export default function ProductCard({ product }) {
    return <article className="product-card">
        <div className="product-visual"><img src={product.image} alt={product.name} />{product.onSale && 
        <span className="badge badge-sale">SALE</span>}{!product.inStock && 
        <span className="badge badge-stock">OUT OF STOCK</span>}</div>
        
        <div className="product-info"><h3>{product.name}</h3>
        <div className="product-bottom">
        <p className="price">{product.price} MAD</p>
        <span className={product.inStock ? 'availability available' : 'availability unavailable'}>{product.inStock ? 'In stock' : 'Currently unavailable'}</span>
        </div></div></article>;
}