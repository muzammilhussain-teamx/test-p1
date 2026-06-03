import Image from 'next/image'
import React from 'react'

const HeroSec1 = () => {
    return (
        <section className='w-full flex justify-center container mx-auto px-4 sm:px-0'>
            <div className="w-full bg-[url('/media/bg.png')] text-white bg-cover bg-no-repeat grid sm:grid-cols-2 gap-10 py-6 sm:px-20 px-5 rounded-3xl"
            >
                {/* Left Side Content */}
                <div className="text-center lg:text-left">
                    <h1 className="text-3xl lg:text-[80px] font-extrabold text-white leading-tight">
                        Adventure of <span className="text-orange-500">Delicacies</span>
                    </h1>
                    <p className="mt-4 text-white text-sm lg:text-base max-w-md mx-auto lg:mx-0">
                        Unlock a world of variety culinary recipes and unleash your inner chef
                        the easy way with Dishsaga.
                    </p>
                    <button className="mt-6 bg-orange-500 text-white py-3 px-6 rounded-full text-sm lg:text-base hover:bg-orange-600 transition">
                        Explore Recipes
                    </button>
                </div>

                <div className='w-full lg:max-w-[80%] mx-auto'>
                    <Image src={"/media/Foodinpan.png"}
                        className='w-full'
                        height={50}
                        width={100}
                        sizes='200'
                        alt='/media/Foodinpan.png'
                    />
                </div>

            </div>
        </section>
    )
}

export default HeroSec1