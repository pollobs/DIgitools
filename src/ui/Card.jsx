import React from 'react';
import { CheckIcon } from 'lucide-react';
 import { ToastContainer, toast } from 'react-toastify';

const Card = ({ product, cartItems, setCartItems}) => {

    const isAdded = cartItems.some(item => item.id === product.id);

    const badge = product.badge;

    function handleAddToCart() {
        setCartItems([...cartItems, product]);
        toast.success('Product added to cart!');
    }

    return (
        <div
            className="flex flex-col justify-start items-start gap-4 rounded-2xl border border-[#F2F2F2] p-6 shadow-sm relative"
        >
            <img src={product.icon} alt={product.title} />

            <div className={`${badge === 'Best Seller' ? 'bg-[#FEF3C6] text-[#BB4D00]' :
                badge === 'Popular' ? 'bg-[#E1E7FF] text-[#4F39F6]' : 'bg-[#DBFCE7] text-[#0A883E]'} px-3 py-1.5 rounded-full text-[14px] font-medium absolute top-2.5 right-2.5`}>
                {product.badge}
            </div>

            <h3 className="text-[24px] font-bold text-[#101727]">
                {product.title}
            </h3>

            <p className="text-base text-[#627382]">
                {product.description}
            </p>

            <div className="flex items-end">
                <span className="text-3xl font-bold text-slate-900">
                    {product.price}
                </span>
                <span className="ml-1 text-sm text-[#627382]">/{product.unit}</span>
            </div>

            <ul className="space-y-2">
                {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                        <CheckIcon className='text-green-600 w-5'></CheckIcon>
                        {feature}
                    </li>
                ))

                }
            </ul>


            <button className={`${!isAdded ? 
            'bg-linear-to-r from-[#4F39F6] to-[#9216FA] text-white cursor-pointer hover:bg-linear-to-r hover:from-[#4F39F6] hover:to-[#4F39F6]' 
            : 'bg-gray-300 text-dark-600'} 
            rounded-full w-full px-5 py-2 text-sm font-medium transition`}
                onClick={() => handleAddToCart()}
                disabled={isAdded}
            >
                {isAdded ? 'Added to Cart' : 'Buy Now'}
            </button>
 <ToastContainer></ToastContainer>
        </div>
       

    );
};

export default Card;