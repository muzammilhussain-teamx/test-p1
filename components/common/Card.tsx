import { HeartIcon, Lock } from 'lucide-react'
import Image from 'next/image'
import React from 'react'



const Card = ({ locked }: { locked: boolean }) => {
    return (
        <div className='rounded-2xl shadow-sm min-w-[200px]'>
            {/* Image */}
            <div className="relative w-full">
                <Image
                    src={"/media/Features.png"}
                    className={`w-full h-full object-cover transition duration-300 ${locked ? "brightness-50 blur-xs" : "brightness-100"
                        }`}
                    height={100}
                    width={500}
                    alt="Foodinpan"
                />

                {/* Lock overlay */}
                {locked && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white gap-3">
                        <div className="bg-orange-500 p-4 rounded-full">
                            <Lock className="w-6 h-6" />
                        </div>
                        <span className="text-center text-sm font-medium">
                            Unlock This Recipe via Patreon
                        </span>
                    </div>
                )}
            </div>

            <div className='mt-4 p-4'>
                <span className="text-sm text-gray-500">Stuffed Zucchini Recipes</span>
                <h3 className="text-md lg:text-lg font-semibold text-gray-900">Mediterranean Stuffed Zucchini</h3>

                <div className="flex items-center gap-2 justify-between ">
                    {/* Rating Stars */}
                    <div className="flex items-center gap-1">
                        <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.963a1 1 0 00.95.69h4.164c.969 0 1.371 1.24.588 1.81l-3.372 2.447a1 1 0 00-.364 1.118l1.286 3.963c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.372 2.447c-.784.57-1.838-.197-1.539-1.118l1.285-3.963a1 1 0 00-.364-1.118L2.638 9.39c-.783-.57-.38-1.81.588-1.81h4.165a1 1 0 00.95-.69l1.286-3.963z" />
                        </svg>
                        <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.963a1 1 0 00.95.69h4.164c.969 0 1.371 1.24.588 1.81l-3.372 2.447a1 1 0 00-.364 1.118l1.286 3.963c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.372 2.447c-.784.57-1.838-.197-1.539-1.118l1.285-3.963a1 1 0 00-.364-1.118L2.638 9.39c-.783-.57-.38-1.81.588-1.81h4.165a1 1 0 00.95-.69l1.286-3.963z" />
                        </svg>
                        <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.963a1 1 0 00.95.69h4.164c.969 0 1.371 1.24.588 1.81l-3.372 2.447a1 1 0 00-.364 1.118l1.286 3.963c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.372 2.447c-.784.57-1.838-.197-1.539-1.118l1.285-3.963a1 1 0 00-.364-1.118L2.638 9.39c-.783-.57-.38-1.81.588-1.81h4.165a1 1 0 00.95-.69l1.286-3.963z" />
                        </svg>
                        <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.963a1 1 0 00.95.69h4.164c.969 0 1.371 1.24.588 1.81l-3.372 2.447a1 1 0 00-.364 1.118l1.286 3.963c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.372 2.447c-.784.57-1.838-.197-1.539-1.118l1.285-3.963a1 1 0 00-.364-1.118L2.638 9.39c-.783-.57-.38-1.81.588-1.81h4.165a1 1 0 00.95-.69l1.286-3.963z" />
                        </svg>
                        <svg className="w-5 h-5 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.963a1 1 0 00.95.69h4.164c.969 0 1.371 1.24.588 1.81l-3.372 2.447a1 1 0 00-.364 1.118l1.286 3.963c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.372 2.447c-.784.57-1.838-.197-1.539-1.118l1.285-3.963a1 1 0 00-.364-1.118L2.638 9.39c-.783-.57-.38-1.81.588-1.81h4.165a1 1 0 00.95-.69l1.286-3.963z" />
                        </svg>
                    </div>

                    {/* Static Heart */}
                    <button className="ml-3 bg-orange-500 p-2 rounded-full shadow-md text-white">
                        <HeartIcon />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Card