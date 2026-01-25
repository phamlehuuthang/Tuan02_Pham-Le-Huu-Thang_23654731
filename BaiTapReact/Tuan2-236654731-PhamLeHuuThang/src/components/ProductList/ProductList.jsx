import './ProductList.css';
const products = [
        { id: 1, name: 'Product A', price: 100 },
        { id: 2, name: 'Product B', price: 150 },
        { id: 3, name: 'Product C', price: 200 },
    ];

export default function ProductList (){
    return (
        <div className='product-page'>
        <h2>Product List</h2>
            <div className="grid">
            {products.map(product => (
            <div key={product.id} className='card'>
                <h3>{product.name}</h3>
                <p>Price: ${product.price}</p>
            </div>
        ))}
        </div>
        </div>
    );
}