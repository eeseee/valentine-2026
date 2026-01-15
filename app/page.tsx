'use client'

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";

// icons
import { ChevronDown } from "lucide-react";

// components
import Word from "@/components/text/word";
import ImageTrail, { ImageTrailItem } from "@/components/fancy/image/image-trail";
import MarqueeAlongSvgPath from "@/components/fancy/blocks/marquee-along-svg-path";
import Floating, { FloatingElement } from "@/components/fancy/image/parallax-floating";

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

const flowers = [
  {
    src: "/flowers/flower 1.png",
    alt: "flower 1",
    width: 150,
    height: 150,
  },
  {
    src: "/flowers/flower 2.png",
    alt: "flower 2",
    width: 250,
    height: 250,
  },
  {
    src: "/flowers/flower 3.png",
    alt: "flower 3",
    width: 650,
    height: 650,
  },
  {
    src: "/flowers/flower 4.png",
    alt: "flower 4",
    width: 150,
    height: 150,
  },
  {
    src: "/flowers/flower 5.png",
    alt: "flower 5",
    width: 150,
    height: 150,
  },
  {
    src: "/flowers/flower 6.png",
    alt: "flower 6",
    width: 250,
    height: 250,
  }
]

export default function Home() {
  const [flowerIndex, setFlowerIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFlowerIndex((prev) => (prev + 1) % flowers.length);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="overflow-x-hidden">
      {/* Welcome Screen */}
      <div className="h-screen w-screen relative">
        <div className="h-full w-full flex flex-col justify-center items-center">
          <div className="flex flex-col items-center gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
            >
              <Image src="/cat.png" alt="cat" width={100} height={100} />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
              className="text-4xl font-semibold"
            >
              hi pookie!
            </motion.h1>
          </div>
        </div>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <h1 className="text-medium font-semibold">scroll down</h1>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-6 h-6"/>
          </motion.div>
        </motion.div>
      </div>

      <div className="h-[50vh]"></div>

      {/* Last Year's Website */}
      <div className="h-screen w-screen relative">
        <div className="w-full max-w-[900px] absolute top-20 left-10">
          <Word paragraph="last year for valentines day i made you a cute site to ask you to be my valentines :)"/>
        </div>
        <motion.div 
          className="absolute bottom-50 left-1/2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-150px" }}
        >
          <Image src="/2025/image 9.png" alt="last year's website" width={500} height={500} />
        </motion.div>
        <motion.div 
          className="absolute top-30 right-30"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true, margin: "-150px" }}
        >
          <Image src="/arrow1.png" alt="arrow 1" width={100} height={100} />
        </motion.div>
        <motion.div 
          className="absolute bottom-35 left-130"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true, margin: "-150px" }}
        >
          <Image src="/arrow2.png" alt="arrow 2" width={200} height={200} />
        </motion.div>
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
        <div className="flex flex-col items-center gap-4 relative z-100">
          <Word paragraph="and on valentines day, opantsu-kun was born!" />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, margin: "-150px" }}
            className="text-sm font-semibold"
          >
            (move your mouse around)
          </motion.p>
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-500px" }}
        >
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
        </motion.div>
      </div>

      <div className="h-[50vh]"></div>
      
      {/* A question */}
      <div className="h-screen w-screen flex items-center justify-center">
        <Word paragraph="but now it's a new year and there's something i want to ask you..."/>
      </div>

      <div className="h-[50vh]"></div>
      
      <div className="h-screen w-screen relative">
        <Floating sensitivity={-1} className="absolute inset-0 overflow-hidden">
          <FloatingElement depth={1} className="top-[15%] left-[11%]">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, margin: "-150px" }}
            >
              <Image src="/gingebread.png" alt="gingebread" width={200} height={200}/>
            </motion.div>
          </FloatingElement>
          <FloatingElement depth={2} className="top-[80%] left-[83%]">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true, margin: "-150px" }}
            >
              <Image src="/photo1.png" alt="photo 1" width={200} height={200}/>
            </motion.div>
          </FloatingElement>
          <FloatingElement depth={3} className="top-[60%] left-[20%] rotate-[8deg]">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true, margin: "-150px" }}
            >
              <Image src="/photo2.jpeg" alt="photo 2" width={350} height={350}/>
            </motion.div>
          </FloatingElement>
          <FloatingElement depth={4} className="top-[20%] left-[83%] rotate-[-11deg]">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              viewport={{ once: true, margin: "-150px" }}
            >
              <Image src="/photo strip.jpeg" alt="photo strip" width={500} height={500}/>
            </motion.div>
          </FloatingElement>
        </Floating>
        <div className="relative z-10 flex flex-col items-center justify-center h-full">
          <motion.div 
            className="relative"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
            viewport={{ once: true, margin: "-150px" }}
          >
            <Image src="/dog.png" alt="dog" width={200} height={200}/>
            <AnimatePresence mode="wait">
              <motion.div
                key={flowerIndex}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3"
              >
                <Image 
                  src={flowers[flowerIndex].src} 
                  alt={flowers[flowerIndex].alt} 
                  width={flowers[flowerIndex].width} 
                  height={flowers[flowerIndex].height} 
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <motion.div 
            className="flex pt-20 items-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            viewport={{ once: true, margin: "-150px" }}
          >
            <h1 className="text-4xl font-semibold">will you be my valentine?</h1>
          </motion.div>
          <motion.div 
            className="flex w-full max-w-[300px] justify-between text-4xl font-semibold pt-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 2 }}
            viewport={{ once: true, margin: "-150px" }}
          >
            <button 
              className="relative group"
              title="click this one:)" 
              onClick={() => {
                window.location.href = "https://www.youtube.com/shorts/Qu7KFMn54Bk";
              }}
            >
              yes
              <Image 
                src="/hover.png" 
                alt="hover" 
                width={160}
                height={160}
                className="absolute w-[160px] max-w-none h-auto top-[55%] left-[55%] -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
              />
            </button>
            <button 
              className="relative group"
              title="don't click this one >:("
              onClick={() => {
                window.alert("wrong answer >:( try again!");
              }}
            >
              no
              <Image
                src="/hover2.png" 
                alt="hover 2" 
                width={160}
                height={160}
                className="absolute w-[120px] max-w-none h-auto top-[55%] left-[55%] -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
              />
            </button>
          </motion.div>
        </div>
      </div>
    </main>
  )
}