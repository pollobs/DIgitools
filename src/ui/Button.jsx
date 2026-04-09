import React from 'react';

const Button = ({text}) => {
    return (
         <button className="rounded-full bg-linear-to-r from-[#4F39F6] to-[#9216FA] px-5 py-2 text-sm font-medium text-white transition hover:bg-linear-to-r hover:from-[#4F39F6] hover:to-[#4F39F6] cursor-pointer">
            {text}
          </button>
    );
};

export default Button;