import { User, Package, Rocket } from 'lucide-react';
import React from 'react';

const Steps = () => {

    const steps = [
        {
            id: "01",
            title: "Create Account",
            description:
                "Sign up for free in seconds. No credit card required to get started.",
            icon: <User className='text-violet-500 w-10 h-10' />
        },
        {
            id: "02",
            title: "Choose Products",
            description:
                "Browse our catalog and select the tools that fit your needs.",
            icon: <Package className='text-violet-500 w-10 h-10' />
        },
        {
            id: "03",
            title: "Start Creating",
            description:
                "Download and start using your premium tools immediately.",
            icon: <Rocket className='text-violet-500 w-10 h-10' />
        },
    ];


    return (
        <section className="bg-[#f9fafc]">
            <div className="container mx-auto flex flex-col items-center gap-12 py-6 md:py-10 px-4 sm:px-6 lg:px-8">


                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                        Get Started In 3 Steps
                    </h2>
                    <p className="mt-4 text-sm text-slate-500 sm:text-base">
                        Start using premium digital tools in minutes, not hours.
                    </p>
                </div>


                <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {steps.map((step) => (
                        <div
                            key={step.id}
                            className="relative rounded-2xl border-2 border-[#F1F1F1] px-6 py-22 text-center"
                        >
                            <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-r from-indigo-500 to-purple-600 text-[14px] font-bold text-white">
                                {step.id}
                            </div>

                            <div className="mx-auto mb-6 flex items-center justify-center rounded-full w-25 h-25 bg-violet-100">
                                <span >
                                    {step.icon}
                                </span>
                            </div>

                            <h3 className="text-2xl font-bold text-[#101727]">
                                {step.title}
                            </h3>

                            <p className="mt-3 text-base text-[#627382]">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Steps;