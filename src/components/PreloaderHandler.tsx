'use client'

import { useEffect } from 'react'

export default function PreloaderHandler() {
  useEffect(() => {
    // Hide preloader when component mounts (page is ready)
    const hidePreloader = () => {
      const preloader = document.querySelector('.preloader') as HTMLElement
      if (preloader) {
        preloader.style.opacity = '0'
        preloader.style.transition = 'opacity 0.5s ease'
        setTimeout(() => {
          preloader.style.display = 'none'
        }, 500)
      }
    }

    // Hide preloader after a short delay to ensure everything is loaded
    const timer = setTimeout(hidePreloader, 1000)

    // Also hide on window load as backup
    window.addEventListener('load', hidePreloader)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('load', hidePreloader)
    }
  }, [])

  return null
}