import { ArrowRightIcon } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const CookingArticles = () => {
    return (
        <section className='w-full container mx-auto px-4 sm:px-0 '>
            <div className='w-full mt-12'>
                <div className='flex justify-between'>
                    <h2 className="text-2xl lg:text-3xl font-bold">
                        <span className="text-[#1f2b4d]">Cooking</span>{" "}
                        <span className="text-orange-500">Articles</span>{" "}
                        <span className="text-[#1f2b4d]">And</span>{" "}
                        <span className="text-orange-500">Guides</span>

                    </h2>

                    {/* Right Button */}
                    <button className="bg-[#1f2b4d] flex items-center text-white text-sm lg:text-base px-4 lg:px-6 py-2 rounded-full hover:bg-[#132044] transition">
                        See All Articles
                    </button>
                </div>


                <div className='mt-15 grid sm:grid-cols-3 gap-6'>
                    <div className=' sm:col-span-2 shadow rounded-2xl sm:p-8 p-4'>
                        <Image src={"/media/boti.png"}
                            className='w-full'
                            width={500}
                            height={100}
                            alt='boti'
                        />
                        <h2 className='sm:text-[22px] text-[32px] my-6'>17 Best Grilling Recipes for Beginner Cooks</h2>
                        <div className='flex gap-3 items-center
                        '>
                            <Image
                                className='rounded-full w-[48px]'
                                src={"/media/profile.png"}
                                width={100}
                                height={100}
                                alt='profile'

                            />
                            <div>
                                <h3 className='text-[16px]'>Joanne Roosevelt</h3>
                                <p className='text-[16px] text-[#606060]'>17 July 2024</p>
                            </div>
                        </div>
                    </div>

                    <div className=' flex h-full flex-col gap-6'>
                        <div className=' flex-1 grid grid-cols-2 gap-2  shadow rounded-2xl sm:p-8 p-4'>
                            <div className="w-full  relative rounded-xl overflow-hidden">
                                <Image
                                    src="/media/boti.png"
                                    alt="boti"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="">
                                <span className="text-xs text-orange-500 font-semibold">STORY</span>
                                <h3 className="mt-1 text-md lg:text-lg  font-semibold text-gray-900 leading-snug">
                                    Global Culinary Adventures From Around the World
                                </h3>
                                <div className="mt-8 text-sm text-gray-500">
                                    <div>Michael Richard</div>
                                    <div>09 May 2023</div>
                                </div>
                            </div>
                        </div>
                        <div className='flex-1 grid grid-cols-2 gap-2 shadow rounded-2xl sm:p-8 p-4'>
                            <div className="w-full  relative rounded-xl overflow-hidden">
                                <Image
                                    src="/media/boti.png"
                                    alt="boti"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="">
                                <span className="text-xs text-orange-500 font-semibold">STORY</span>
                                <h3 className="mt-1 text-md lg:text-lg  font-semibold text-gray-900 leading-snug">
                                    Global Culinary Adventures From Around the World
                                </h3>
                                <div className="mt-8 text-sm text-gray-500">
                                    <div>Michael Richard</div>
                                    <div>09 May 2023</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    )
}

export default CookingArticles