import React from 'react'
import Image from "next/image";


function duplicate() {
  return (
    <div
      className=" 
    w-[1520px] 
    h-[450px] 
    rounded-[40px] 
    p-[48px] 
    flex 
    gap-[10px] 
    opacity-100
    bg-cover bg-no-repeat bg-center"
      style={{ backgroundImage: "url('/bg-image.jpg')" }}
    >
      <Image
        h-auto
        src="/Frame.png"
        alt="Frame"
        width={1520}
        height={300}
        className="rounded-[10px] "
      />
      {/* <img src="/Frame.png" alt="Frame" className="w-full h-auto " /> */}
    </div>
  )
}

export default duplicate