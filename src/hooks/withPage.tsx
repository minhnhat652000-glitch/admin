import { LoadingPage } from './LoadingPage'
import { useOnLoadImages } from './images'
import React, { type ComponentType, useRef } from 'react'

export function withPage<T>(Component: ComponentType<T>) {
  return (hocProps: T) => {
    const wrapperRef = useRef<HTMLDivElement>(null)
    const imagesLoaded = useOnLoadImages(wrapperRef as any, true)
    return (
      <React.Suspense>
        <div ref={wrapperRef}>
          <Component {...(hocProps as T)} loadedPage={imagesLoaded} />
        </div>
        <LoadingPage isOpen={imagesLoaded} />
      </React.Suspense>
    )
  }
}
