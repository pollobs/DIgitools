import React from "react";

const Cta = () => {
    return (
        <section className="bg-linear-to-r from-[#4F39F6] to-[#9216FA] py-10 md:py-20 lg:py-30">
            <div className="container mx-auto flex flex-col items-center gap-10 px-4 sm:px-6 lg:px-8">

                <div className="mx-auto max-w-2xl text-white text-center">
                    <h2 className="text-3xl font-bold t sm:text-4xl">
                        Ready to Transform Your Workflow?
                    </h2>
                    <p className="mt-4 text-sm sm:text-base">
                        Join thousands of professionals who are already using Digitools to work smarter.Start your free trial today.
                    </p>
                </div>

                <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center justify-center gap-4 ">
                    <button className="rounded-full bg-white px-8 py-4 text-base font-semibold text-violet-600 transition cursor-pointer hover:bg-white/90">
                        Explore Products
                    </button>

                    <button className="rounded-full border border-white px-8 py-4 text-base font-semibold text-white transition cursor-pointer hover:bg-white/10">
                        View Pricing
                    </button>
                </div>

                <p className="text-base text-white">
                    14-day free trial • No credit card required • Cancel anytime
                </p>
                </div>
            </div>
        </section>
    );
}

export default Cta;