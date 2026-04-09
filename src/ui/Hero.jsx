import React from 'react';
import { Play, PlayIcon } from "lucide-react";
import Button from './Button';
import Banner from '../assets/banner.png'

const Hero = () => {
    return (
        <section>
            <div className="container mx-auto flex flex-col lg:flex-row items-center gap-12 py-6 md:py-10 px-4 sm:px-6 lg:px-8">
               
                {/* Left Content */}
                <div className="flex flex-col items-start lg:max-w-160">
                    <div className="mb-4 flex items-center rounded-full bg-violet-100 px-4 py-2 text-[16px] font-medium text-violet-600">
                        <span className="mr-2 h-2 w-2 rounded-full bg-violet-500"></span>
                        New: AI-Powered Tools Available
                    </div>

                    <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-[72px]">
                        Supercharge Your Digital Workflow
                    </h1>

                    <p className="mt-4 text-base text-slate-500 md:text-lg">
                        Access premium AI tools, design assets, templates, and productivity
                        software—all in one place. Start creating faster today.
                    </p>

                    <p className="mt-3 inline-block text-lg font-medium text-slate-700">
                        Explore Products
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <Button text="Explore Products"></Button>

                        <button className="btn text-violet-500 rounded-full border-violet-500">
                            <PlayIcon className='w-4'></PlayIcon>
                            Watch Demo
                        </button>
                    </div>
                </div>

                {/* Right Image */}
                <div className="w-full lg:w-1/2">
                        <img
                            src={Banner}
                            className="h-full w-full object-cover"
                        />
                </div>
            </div>
        </section>
    );
};

export default Hero;