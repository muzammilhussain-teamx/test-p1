import Image from 'next/image'
import React from 'react'

const MarketingSec = () => {
    return (
        <div className='container mx-auto my-12 px-4 sm:px-0'>
            <Image src={"/media/Marketing.svg"}
                className='w-[900px] mx-auto'
                width={100}
                height={100}
                sizes={"100"}
                alt='/media/Marketing.svg'
            />
        </div>)
}

export default MarketingSec