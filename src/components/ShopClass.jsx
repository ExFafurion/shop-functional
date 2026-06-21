import React, { Component } from 'react';
import ProductCardClass from './ProductCardClass';

class ShopClass extends Component {
  constructor(props) {
    super(props);
    this.state = {
      products: [
        { id: 4, name: 'Классный рюкзак', price: 3490, image: 'https://via.placeholder.com/150' },
        { id: 5, name: 'Термокружка', price: 1290, image: 'https://via.placeholder.com/150' },
        { id: 6, name: 'Фитнес-браслет', price: 2190, image: 'https://via.placeholder.com/150' },
      ],
    };
  }

  render() {
    const { products } = this.state;
    return (
      <section className="shop-class">
        <h1>Магазин (классовый компонент)</h1>
        <div className="product-list">
          {products.map(product => (
            <ProductCardClass key={product.id} product={product} />
          ))}
        </div>
      </section>
    );
  }
}

export default ShopClass;