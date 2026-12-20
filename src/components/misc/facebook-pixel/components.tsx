'use client'

import { FB_PIXEL_ID, pageview } from "@/helpers/pixel/functions"
import { usePathname } from "next/navigation"
import Script from "next/script"
import { FC, useEffect, useState } from "react"

export const FacebookPixel : FC = () => {
    const [loaded, setLoaded] = useState(false)
    const pathname = usePathname()

    useEffect(() => {
        if (!loaded) return

        pageview()
    }, [pathname, loaded])

    return (
        <Script
            id="fb-pixel"
            src="/js/pixel.js"
            strategy="afterInteractive"
            onLoad={() => setLoaded(true)}
            data-pixel-id={FB_PIXEL_ID}
        />
    )
}