import React from 'react';
import { Check } from "lucide-react";
import Button from './Button.jsx';

const Pricing = () => {
    return (
        <section>
            <div className="container mx-auto flex flex-col items-center gap-12 py-6 md:py-10 px-4 sm:px-6 lg:px-8">


                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                        Simple, Transparent Pricing
                    </h2>
                    <p className="mt-4 text-base text-slate-500 ">
                        Choose the plan that fits your needs. Upgrade or downgrade anytime.
                    </p>
                </div>

                <div className="mt-10 w-full grid gap-8 md:grid-cols-2 lg:grid-cols-3">

                     <div className="flex flex-col gap-4 rounded-2xl bg-[#f9fafc] p-6">
                        <div>
                            <h3 className="text-2xl font-bold">Starter</h3>
                            <p className="mt-2 text-base">Perfect for getting started</p>
                        </div>

                        <div className="flex items-end">
                            <span className="text-[40px] font-bold">$0</span>
                            <span className="ml-2 mb-2 text-base">/Month</span>
                        </div>

                        <ul className="flex-1 space-y-2 text-base font-medium text-[#627382]">
                            <li className="flex justify-start items-center gap-2">
                                <Check  size={20} /> Access to 10 free tools
                            </li>
                            <li className="flex justify-start items-center gap-2">
                                <Check className="text-green-500" size={20} /> Basic templates
                            </li>
                            <li className="flex justify-start items-center  gap-2">
                                <Check className="text-green-500" size={20} /> Community support
                            </li>
                            <li className="flex justify-start items-center gap-2">
                                <Check className="text-green-500" size={20} /> 1 project per month
                            </li>
                        </ul>

                       <Button text="Get Started Free"></Button>
                    </div>
                    
                    <div className="flex flex-col gap-4 rounded-2xl p-6 bg-linear-to-r from-[#4F39F6] to-[#9216FA] text-white">
                        <div>
                            <h3 className="text-2xl font-bold">Pro</h3>
                            <p className="mt-2 text-base">Best for professionals</p>
                        </div>

                        <div className="flex items-end">
                            <span className="text-[40px] font-bold">$29</span>
                            <span className="ml-2 mb-2 text-base">/Month</span>
                        </div>

                        <ul className="flex-1 space-y-2 text-base font-medium">
                            <li className="flex justify-start items-center gap-2">
                                <Check size={20} /> Access to all premium tools
                            </li>
                            <li className="flex justify-start items-center gap-2">
                                <Check  size={20} /> Unlimited templates
                            </li>
                            <li className="flex justify-start items-center  gap-2">
                                <Check  size={20} /> Priority support
                            </li>
                            <li className="flex justify-start items-center gap-2">
                                <Check size={20} /> Unlimited projects
                            </li>
                            <li className="flex justify-start items-center gap-2">
                                <Check size={20} /> Cloud sync
                            </li>
                            <li className="flex justify-start items-center gap-2">
                                <Check size={20} /> Advanced analytics
                            </li>
                        </ul>

                       <button className="rounded-full bg-white text-[#4F39F6] px-5 py-2 text-sm font-medium transition hover:bg-gray-100 cursor-pointer">
                            Start Pro Trial
                        </button>
                    </div>

                    <div className="flex flex-col gap-4 rounded-2xl bg-[#f9fafc] p-6">
                        <div>
                            <h3 className="text-2xl font-bold">Enterprise</h3>
                            <p className="mt-2 text-base">For teams and businesses</p>
                        </div>

                        <div className="flex items-end">
                            <span className="text-[40px] font-bold">$99</span>
                            <span className="ml-2 mb-2 text-base">/Month</span>
                        </div>

                        <ul className="flex-1 space-y-2 text-base font-medium text-[#627382]">
                            <li className="flex justify-start items-center gap-2">
                                <Check  size={20} /> Everything in Pro
                            </li>
                            <li className="flex justify-start items-center gap-2">
                                <Check className="text-green-500" size={20} /> Team collaboration
                            </li>
                            <li className="flex justify-start items-center  gap-2">
                                <Check className="text-green-500" size={20} /> Custom integrations
                            </li>
                            <li className="flex justify-start items-center gap-2">
                                <Check className="text-green-500" size={20} /> Dedicated support
                            </li>
                            <li className="flex justify-start items-center gap-2">
                                <Check className="text-green-500" size={20} /> SLA guarantee
                            </li>
                            <li className="flex justify-start items-center gap-2">
                                <Check className="text-green-500" size={20} /> Custom branding
                            </li>
                        </ul>

                       <Button text="Contact Sales"></Button>
                    </div>


                </div>
            </div>
        </section>
    );
};

export default Pricing;