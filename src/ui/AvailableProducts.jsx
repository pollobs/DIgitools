import React from 'react';
import Card from './Card.jsx';

const AvailableProducts = ({ products, cartItems, setCartItems }) => {


    return (
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
                <Card
                    key={product.id}
                    product={product}
                    cartItems={cartItems}
                    setCartItems={setCartItems}>
                </Card>
            ))}
        </div>
    );
};

export default AvailableProducts;