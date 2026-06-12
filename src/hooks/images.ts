import { type RefObject, useEffect, useState } from 'react'
import imagesLoaded from 'imagesloaded'

export const useOnLoadImages = (
  ref: RefObject<HTMLElement>,
  inLoadPage = false
) => {
  const [status, setStatus] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    if (inLoadPage) {
      document.documentElement.classList.add('page-content-loading')
      document.documentElement.classList.remove('page-content-loaded')
    }
    imagesLoaded(ref.current, function () {
      // console.log('all images are loaded')
      if (inLoadPage) {
        window.scrollTo({ top: 0 })
      }
      setStatus(true)
      if (inLoadPage) {
        document.documentElement.classList.remove('page-content-loading')
        document.documentElement.classList.add('page-content-loaded')
      }
    })
    return
  }, [ref])
  return status
}
