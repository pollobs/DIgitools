import React from 'react';

const Stats = () => {

     const stats = [
    { value: "50K+", label: "Active Users" },
    { value: "200+", label: "Premium Tools" },
    { value: "4.9", label: "Rating" },
  ];

    return (
        <section className="w-full bg-linear-to-r from-blue-600 via-violet-600 to-fuchsia-600">
            <div className="container mx-auto px-4 py-10 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap- text-center md:grid-cols-3 md:gap-0">

                    {stats.map((stat, index) => (
                        <div key={index} className="flex flex-col items-center justify-center">
                            <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">{stat.value}</div>
                            <div className="mt-2 text-xl md:text-2xl text-gray-200">{stat.label}</div>
                        </div>
                    ))}

                </div>      
            </div>
        </section>
    );
};

export default Stats;