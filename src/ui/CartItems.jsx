import React from 'react';
 import { ToastContainer, toast } from 'react-toastify';

const CartItems = ({ cartItems, setCartItems }) => {

    const removeItem = (id) => {
        const updatedCart = cartItems.filter(item => item.id !== id);
        setCartItems(updatedCart);
        toast.warn('Product removed from cart!');
    };

    const total = cartItems.reduce((sum, item) => sum + item.price, 0);

    function handleCheckout() {
        const updatedCart = [];
        setCartItems(updatedCart);
        toast.success('Checkout successful!');
    }

    return (
        <div className="flex flex-col gap-4 p-6 md:p-10 border-2 border-[#F2F2F2] rounded-2xl max-w-4xl mx-auto mt-10">
            <h2 className="text-2xl font-semibold mb-6">Your Cart</h2>

            {cartItems.length > 0 ? (
                 <div className="flex flex-col gap-6 w-full">
                 <div className="space-y-4">
                {cartItems.map((item) => (
                    <div
                        key={item.id}
                        className="flex items-center justify-between bg-gray-100 p-5 rounded-xl"
                    >
                        <div className="flex items-center gap-4">
                            <img
                                src={item.icon}
                                alt={item.title}
                            />
                            <div>
                                <h3 className="font-medium text-xl text-[#101727]">{item.title}</h3>
                                <p className="text-base text-[#627382]">${item.price}</p>
                            </div>
                        </div>

                        <button
                            onClick={() => removeItem(item.id)}
                            className="text-pink-500 hover:text-pink-600 transition cursor-pointer"
                        >
                            Remove
                        </button>
                    </div>
                ))}
            </div>


            <div className="flex justify-between items-center mt-6">
                <p className="text-base text-[#627382]">Total:</p>
                <p className="text-2xl font-bold">${total}</p>
            </div>


            <button className="rounded-full w-full bg-linear-to-r from-[#4F39F6] to-[#9216FA] px-5 py-2 text-sm font-medium text-white transition hover:bg-linear-to-r hover:from-[#4F39F6] hover:to-[#4F39F6] cursor-pointer"
                onClick={() => handleCheckout()}>
                Proceed To Checkout
            </button>
           </div>
            ) : ( <div>
                <p className='text-xl text-[#627382]'>Your Cart Is Empty</p>
            </div>)}

           <ToastContainer></ToastContainer>
        </div>
    );
};

export default CartItems;