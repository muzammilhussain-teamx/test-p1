"use client";

import { Heart, Search, User, Globe2, Menu, X, Globe } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="w-full container mx-auto px-4 sm:px-0">
            <nav className="mx-auto flex h-[72px]  items-center justify-between ">
                {/* Logo */}
                <Link className="flex items-center gap-2" href={"/"}>
                    <Image src={"/media/Logo.svg"}
                        className="w-[128.88]"
                        height={100}
                        width={400}
                        alt="/media/Logo.svg"
                    />
                </Link>

                {/* Desktop Menu */}
                <div className="hidden items-center gap-9 lg:flex">
                    {links.map((link, index) => (
                        <Link href={"/"}
                            key={link}
                            className={`relative text-[18px] font-medium text-[#333] ${index === 0
                                ? "after:absolute after:-bottom-[18px] after:left-0 after:h-[2px] after:w-full after:bg-[#ff642f]"
                                : ""
                                }`}
                        >
                            {link === "Other Pages" ? (
                                <select className="bg-transparent outline-none">
                                    <option value="">Other Pages</option>
                                    <option value="xyz-1">Xyz</option>
                                    <option value="xyz-2">Xyz</option>
                                    <option value="xyz-3">Xyz</option>
                                </select>
                            ) : (
                                link
                            )}

                        </Link>
                    ))}
                </div>

                {/* Right Side */}
                <div className="hidden items-center gap-3 lg:flex">
                    <button className="flex items-center gap-1 text-[14px] font-medium text-[#1f2a44]">
                        <Globe size={17} />
                        AR
                    </button>

                    <div className="flex w-[180px] items-center rounded-full bg-[#f1f1f1] px-4">
                        <input
                            placeholder="Search..."
                            className="w-full bg-transparent text-[13px] outline-none placeholder:text-[#aaa] py-2"
                        />
                    </div>

                    <button className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eef1f8] text-[#132044]">
                        <Search size={17} />
                    </button>

                    <button className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff642f] text-white">
                        <Heart size={18} fill="white" />
                    </button>

                    <button className="flex h-9 w-9 items-center justify-center rounded-full bg-[#132044] text-white">
                        <User size={17} />
                    </button>
                </div>

                {/* Mobile Button */}
                <button
                    onClick={() => setOpen(!open)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#132044] shadow-sm lg:hidden"
                >
                    {open ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>

            {/* Mobile Menu */}
            {open && (
                <div className="border-t bg-white px-5 py-5 lg:hidden">
                    <div className="flex flex-col gap-4">
                        {links.map((link) => (
                            <Link href={"/"}
                                key={link}
                                className="text-left text-[15px] font-medium text-[#333]"
                            >
                                {link}
                                {link === "Other Pages" && <span className="ml-1">⌄</span>}
                            </Link>
                        ))}

                        <div className="mt-2 flex items-center gap-3">
                            <button className="flex items-center gap-1 text-[14px] font-medium">
                                <Globe2 size={17} />
                                AR
                            </button>

                            <button className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eef1f8] text-[#132044]">
                                <Search size={17} />
                            </button>

                            <button className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff642f] text-white">
                                <Heart size={18} fill="white" />
                            </button>

                            <button className="flex h-9 w-9 items-center justify-center rounded-full bg-[#132044] text-white">
                                <User size={17} />
                            </button>
                        </div>

                        <input
                            placeholder="Search..."
                            className="mt-2 h-11 rounded-full bg-[#f1f1f1] px-4 text-[14px] outline-none"
                        />
                    </div>
                </div>
            )}
        </header>
    );
}

const links = [
    "Home",
    "Healthy Recipes",
    "Special Occasions",
    "Meals",
    "Other Pages",
];