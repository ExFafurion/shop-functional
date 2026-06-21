import ProductCard from './ProductCard';

function ShopFunctional() {
  const products = [
    { id: 1, name: 'Умный браслет', price: 2990, image: 'https://via.placeholder.com/150' },
    { id: 2, name: 'Беспроводные наушники', price: 5490, image: 'https://via.placeholder.com/150' },
    { id: 3, name: 'Портативная колонка', price: 1990, image: 'https://via.placeholder.com/150' },
  ];

  return (
    <section className="shop-functional">
      <h1>Магазин (функциональный компонент)</h1>
      <div className="product-list">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default ShopFunctional;