import Image from 'next/image'
import React from 'react'

const Footer = () => {
    return (
        <footer className='w-full container mx-auto px-4 sm:px-0 text-22px sm:text-[32px]'>
            <div className=" mb-8 rounded-3xl w-full bg-[url('/media/bg.png')] text-white bg-cover bg-no-repeat  grid sm:grid-cols-2 p-10 gap-8">
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <Image src={"/media/LogoWhite.svg"}
                        className='w-[158]'
                            width={100}
                            height={100}
                            alt='logo'
                        />
                    </div>
                    <p className=" text-white/80">
                        Join Dishesaga now and embark on a culinary journey to explore, create, and savor amazing recipes!
                    </p>
                    <p className="mt-10 text-xs text-white/60">
                        Copyright © 2024 TeamX. All rights reserved.
                    </p>
                </div>

                <div>
                    <div className='flex gap-8'>
                        {/* COMPANY */}
                        <div>
                            <h4 className="text-orange-500 font-semibold mb-2">Company</h4>
                            <ul className="space-y-1 mt-8  text-white/80">
                                <li>Home</li>
                                <li>About Us</li>
                                <li>Blogs</li>
                                <li>Recipes Owner</li>
                            </ul>
                        </div>

                        {/* Support Links */}
                        <div>
                            <h4 className="text-orange-500 font-semibold mb-2">Support</h4>
                            <ul className="space-y-1 mt-8  text-white/80">
                                <li>FAQ</li>
                                <li>Membership</li>
                                <li>User Policy</li>
                                <li>Contact Us</li>
                            </ul>
                        </div>
                        {/* COntacts */}
                        <div>
                            <h4 className="text-orange-500 font-semibold mb-2">Support</h4>
                            <ul className="space-y-1 mt-8  text-white/80">
                                <li>FAQ</li>
                                <li>Membership</li>
                                <li>User Policy</li>
                                <li>Contact Us</li>
                            </ul>
                        </div>
                    </div>
                    <div className='mt-10'>
                        <input
                            type="email"
                            placeholder="Enter your email address..."
                            className="flex-1 px-3 py-2 rounded-l-full bg-white/10 placeholder-white/60 text-white focus:outline-none"
                        />
                        <button className="bg-orange-500 px-4 py-2 rounded-r-full hover:bg-orange-600 transition">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer