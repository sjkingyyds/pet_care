'use client'

import { useEffect, useState } from 'react'

const slides = [
  { label: '接待区', alt: '接待休息区', title: '温暖接待与休息区', description: '柔和光线与舒适座席，让初次到店也自在', position: '0%' },
  { label: '洗护区', alt: '专业洗护区', title: '独立专业洗护区', description: '明亮洁净的洗护空间，细节与卫生都看得见', position: '50%' },
  { label: '美容区', alt: '美容造型区', title: '精细美容造型区', description: '专业设备与整洁工具，认真完成每一份造型', position: '100%' },
]

export default function SpaceCarousel() {
  const [index, setIndex] = useState(0)
  const slide = slides[index]

  useEffect(() => {
    const timer = setInterval(() => setIndex(current => (current + 1) % slides.length), 5000)
    return () => clearInterval(timer)
  }, [])

  function move(offset) {
    setIndex(current => (current + offset + slides.length) % slides.length)
  }

  return (
    <div className="space-carousel" aria-roledescription="轮播图">
      <img
        id="space-image"
        src="/assets/pet-salon-interior.png"
        alt={`高端宠物洗护店${slide.alt}`}
        style={{ objectPosition: `${slide.position} center` }}
      />
      <div className="space-caption">
        <strong id="space-title">{slide.title}</strong>
        <span id="space-desc">{slide.description}</span>
      </div>
      <div className="space-controls">
        <div className="space-dots">
          {slides.map(({ label }, slideIndex) => (
            <button
              key={label}
              type="button"
              aria-label={`显示${label}`}
              aria-current={index === slideIndex}
              onClick={() => setIndex(slideIndex)}
            />
          ))}
        </div>
        <button type="button" id="space-prev" aria-label="上一张" onClick={() => move(-1)}>‹</button>
        <button type="button" id="space-next" aria-label="下一张" onClick={() => move(1)}>›</button>
      </div>
    </div>
  )
}
