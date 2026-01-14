'use client'

import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import React, { useRef } from 'react';
import { cn } from '@/lib/utils';

export default function Paragraph({
    paragraph,
    className
}: {
    paragraph: string
    className?: string
}) {

  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.9", "start 0.25"]
  })

  const words = paragraph.split(" ")
  return (
    <p 
      ref={container}         
      className={cn("flex text-4xl font-semibold text-black leading-none p-10 max-w-[1280px] flex-wrap", className)}
    >
    {
      words.map( (word, i) => {
        const start = i / words.length
        const end = start + (1 / words.length)
        return <Word key={i} progress={scrollYProgress} range={[start, end]}>{word}</Word>
      })
    }
    </p>
  )
}

const Word = ({
    children, 
    progress, 
    range
}: {
    children: React.ReactNode
    progress: MotionValue<number>
    range: [number, number]
}) => {
  const opacity = useTransform(progress, range, [0, 1])
  return <span className="relative mr-3 mt-3">
    <span className="absolute opacity-20">{children}</span>
    <motion.span style={{opacity: opacity}}>{children}</motion.span>
  </span>
}
