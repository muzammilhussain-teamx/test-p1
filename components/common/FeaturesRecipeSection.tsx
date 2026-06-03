"use client"
import { ArrowRightIcon } from 'lucide-react'
import React from 'react'
import Card from './Card'

const FeaturesRecipeSection = () => {
    return (
        <section className='w-full container mx-auto px-4 sm:px-0 '>
            <div className='w-full mt-[150px]'>
                <div className='flex justify-between'>
                    <h2 className="text-2xl lg:text-3xl font-bold">
                        <span className="text-[#1f2b4d]">Features</span>{" "}
                        <span className="text-orange-500">Recipes</span>
                    </h2>

                    {/* Right Button */}
                    <button className="bg-[#1f2b4d] flex items-center text-white text-sm lg:text-base px-4 lg:px-6 py-2 rounded-full hover:bg-[#132044] transition">
                        View all
                        <ArrowRightIcon />
                    </button>
                </div>
            </div>
            <div className='mt-15 grid sm:grid-cols-2 md:grid-cols-3 grid-cols-1 gap-15 '>
                {[1, 2, 3, 4, 5, 6].map((it) => (
                    <Card key={it} locked={it % 2 == 0 ? true : false} />
                ))}
            </div>
        </section>
    )
}

export default FeaturesRecipeSection