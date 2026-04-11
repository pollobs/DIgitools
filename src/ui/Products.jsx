import { use, useState } from 'react';
import AvailableProducts from './AvailableProducts.jsx';
import CartItems from './CartItems.jsx';

const Products = ({ productPromise }) => {

    const products = use(productPromise);

    const [buying, setBuying] = useState(false);

    const [cartItems, setCartItems] = useState([]);

    return (
        <div>
            <section className="py-16 sm:py-20">
                <div className="mx-auto container px-4 py-4 sm:px-6 lg:px-8">

                    <div className="max-w-135 mx-auto flex flex-col justify-center items-center text-center ">
                        <h2 className="text-3xl font-bold text-[#101727] md:text-4xl lg:text-5xl">
                            Premium Digital Tools
                        </h2>

                        <p className="my-4 text-base leading-6 text-[#627382] ">
                            Choose from our curated collection of premium digital products designed
                            to boost your productivity and creativity.
                        </p>

                        <div className="flex items-center rounded-full border border-[#F6F6F6] p-1">
                            <button className={`px-4 py-2 text-sm font-medium rounded-full cursor-pointer ${!buying ? 'bg-violet-600 text-white' : 'text-[#101727]'}`} onClick={() => setBuying(false)}>
                                Products
                            </button>

                            <button className={`px-4 py-2 text-sm font-medium rounded-full cursor-pointer ${buying ? 'bg-violet-600 text-white' : 'text-[#101727]'}`} onClick={() => setBuying(true)}>
                                Cart <span>{cartItems.length}</span>
                            </button>
                        </div>
                    </div>

                    {!buying ?
                        <AvailableProducts
                            products={products}
                            cartItems={cartItems}
                            setCartItems={setCartItems}
                        />
                        : (
                            <CartItems
                                cartItems={cartItems}
                                setCartItems={setCartItems}
                            />
                        )}

                </div>
            </section>
        </div>
    );
};

export default Products;