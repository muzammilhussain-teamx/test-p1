import { ChefHat, Heart, Play, Timer } from 'lucide-react'
import React from 'react'

const GrilledChicken = () => {
    return (
        <section className='w-full container mx-auto px-4 sm:px-0'>
            <div className="mt-12 w-full
                rounded-2xl 
                bg-[url('/media/Grilled.png')] 
                text-white bg-cover bg-no-repeat 
                grid md:grid-cols-2 
                p-6
                sm:p-20">
                <div></div>
                <div>
                    <div className="flex justify-end">
                        <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition">
                            <Heart className="w-5 h-5 text-white" />
                        </button>
                        <button className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition">
                            <Play className="w-5 h-5 text-white" />
                        </button>
                    </div>

                    <div className='sm:mt-8'>
                        <h1 className="text-3xl sm:text-6xl font-extrabold text-white leading-tight">
                            Mediterranea <span className="text-orange-500">Grilled</span> Chicken
                        </h1>
                        <p className="mt-3 text-sm lg:text-base text-white/90">
                            Indulge in the flavors of the Mediterranean with our succulent Grilled Chicken.
                            Marinated in a blend of aromatic herbs, this dish is served with creamy tzatziki
                            sauce for an exquisite experience.
                        </p>
                    </div>

                    <div className="mt-20 flex items-center gap-6 text-sm lg:text-base text-white/80">
                        <div className="flex items-center gap-1">
                            <Timer className='text-[#F7AF31]' />
                            <span>45 minutes</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <ChefHat className='text-[#F7AF31]' />
                            <span>Emily Parker</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default GrilledChicken