import { ArrowRightIcon } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const categories = [
    {
        "id": 1,
        "title": "Chicken",
        "imageSrc": "/media/cookie.png"
    },
    {
        "id": 2,
        "title": "Smoothies",
        "imageSrc": "/media/cookie.png"
    },
    {
        "id": 3,
        "title": "Lasagna",
        "imageSrc": "/media/cookie.png"
    },
    {
        "id": 4,
        "title": "Pancakes",
        "imageSrc": "/media/cookie.png"
    },
    {
        "id": 5,
        "title": "Meatloaf",
        "imageSrc": "/media/cookie.png"
    },
    {
        "id": 6,
        "title": "Cookies",
        "imageSrc": "/media/cookie.png"
    }
]

const Categories = () => {
    return (
        <section className='w-full container mx-auto px-4 sm:px-0 '>
            <div className='w-full mt-[150px]'>
                <div className='flex justify-between'>
                    <h2 className="text-2xl lg:text-3xl font-bold">
                        <span className="text-[#1f2b4d]">Categories</span>{" "}

                    </h2>

                    {/* Right Button */}
                    <button className="bg-[#1f2b4d] flex items-center text-white text-sm lg:text-base px-4 lg:px-6 py-2 rounded-full hover:bg-[#132044] transition">
                        View all
                        <ArrowRightIcon />
                    </button>
                </div>
                <div className='mt-15 grid md:grid-cols-6 grid-cols-2 gap-9'>
                    {categories.map((el) => (
                        <div className='' key={el.id}>
                            < Image src={el.imageSrc}
                            className='w-full'
                                height={100}
                                width={100}
                                alt={el.title}
                            />
                            <p className='font-helvetica-medium sm:text-[24px] text-[18px] mx-auto w-fit mt-4'>
                                {el.title}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Categories