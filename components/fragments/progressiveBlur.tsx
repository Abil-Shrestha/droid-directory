'use client'

import dynamic from 'next/dynamic'

const ProgressiveBlur = () => {
  return (
    <div className="pointer-events-none fixed top-0 z-50 h-[12px] w-full backdrop-blur-sm [mask-image:linear-gradient(to_top,rgba(255,255,255,0)_0%,rgba(255,255,255,1)_75%)] lg:h-[36px]" />
  )
}

export default dynamic(() => Promise.resolve(ProgressiveBlur), { ssr: false })