'use client'

import Image from "next/image";
import { motion } from "motion/react";

// icons
import { ChevronDown } from "lucide-react";

// components
import Word from "@/components/text/word";
import ImageTrail, { ImageTrailItem } from "@/components/fancy/image/image-trail";
import MarqueeAlongSvgPath from "@/components/fancy/blocks/marquee-along-svg-path";

const images = [
  "/2025/IMG_5426.JPEG",
  "/2025/IMG_5432.JPEG",
  "/2025/IMG_7195.JPEG",
  "/2025/IMG_7199.JPEG",
  "/2025/IMG_7202.JPEG",
  "/2025/IMG_7705.JPEG",
  "/2025/IMG_7738.JPEG",
  "/2025/IMG_7740.JPEG",
  "/2025/IMG_7748.JPEG",
  "/2025/IMG_7751.JPEG",
]
const path = "M140 20C73 20 20 74 20 140c0 135 136 170 228 303 88-132 229-173 229-303 0-66-54-120-120-120-48 0-90 28-109 69-19-41-60-69-108-69z"

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      {/* Welcome Screen */}
      <div className="h-screen w-screen relative">
        <div className="h-full w-full flex flex-col justify-center items-center">
          <div className="flex flex-col items-center gap-4">
            <Image src="/cat.png" alt="cat" width={100} height={100} />
            <h1 className="text-4xl font-semibold">hi pookie!</h1>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <h1 className="text-medium font-semibold">scroll down</h1>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-6 h-6"/>
          </motion.div>
        </div>
      </div>

      <div className="h-[50vh]"></div>

      {/* Last Year's Website */}
      <div className="h-screen w-screen relative">
        <div className="w-full max-w-[900px] absolute top-20 left-10">
          <Word paragraph="last year for valentines day i made you a cute site to ask you to be my valentines :)"/>
        </div>
        <div className="absolute bottom-50 left-1/2">
          <Image src="/2025/image 9.png" alt="last year's website" width={500} height={500} />
        </div>
      </div>

      {/* Opantsu-kun */}
      <div className="h-screen w-screen flex items-center justify-center relative overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]">
        <ImageTrail className="absolute inset-0">
          {
            [1, 2, 3, 4, 5].map((item) => (
              <ImageTrailItem key={item}>
                <Image src="/opantsu-kun.png" alt="opantsu-kun" width={400} height={400} />
              </ImageTrailItem>
            ))
          }
        </ImageTrail>
        <div className="flex items-center gap-4 relative z-100">
          <Word paragraph="and on valentines day, opantsu-kun was born!" />
        </div>
      </div>

      <div className="h-[50vh]"></div>
      
      {/* Last Year's Valentines Day */}
      <div className="h-screen w-screen flex flex-col gap-10 items-center overflow-hidden">
        <div>
          <Word 
            paragraph="then we had an amazing dinner at como taperia, got some drinks at la fabrique, and then went home where honey surprised me with a valentines course in bed!" 
            className="justify-center"
          />
        </div>

        <MarqueeAlongSvgPath path={path} slowdownOnHover={true} repeat={2}>
          {
            images.map((item, index) => (
              <div
                key={index}
                className="hover:scale-150 duration-300 ease-in-out"
              >
                <Image src={item} alt="image" width={75} height={75} />
              </div>
            ))
          }
        </MarqueeAlongSvgPath>
      </div>

      <div className="h-[50vh]"></div>
      
      {/* A question */}
      <div className="h-screen w-screen flex items-center justify-center">
        <Word paragraph="but now it's a new year and there's something i want to ask you..."/>
      </div>

      <div className="h-[50vh]"></div>
      
      <div className="h-screen w-screen">
        <div>
          
        </div>
      </div>
    </main>
  )
}