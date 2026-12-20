'use client'

import { Logo } from "@/components/brandings"
import { PlainFacebook, PlainInstagram } from "@/components/icons"
import { Inter, NunitoSans, VarelaRound } from "@/configs/fonts"
import { NavbarContext } from "@/contexts/navbar-context"
import { NavbarContextType } from "@/contexts/navbar-context/types"
import { useGetLocation } from "@/location/hooks"
import Link from "next/link"
import { FC, useContext, useEffect, useRef } from "react"
import { Mail, MapPin, Phone } from "react-feather"
import { FooterProps } from "./props"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Grid, Pagination } from "swiper/modules"

const filter = {
    isActive        : '1',
    isBookingable   : '1'
}

export const Footer : FC<FooterProps> = ({
    logo
}) => {
    const elementRef = useRef<HTMLElement>(null)
    const { observe, unobserve } = useContext(NavbarContext) as NavbarContextType

    const { data, isLoading, error } = useGetLocation(filter)

    useEffect(() => {
        if (!elementRef.current) {
            return
        }

        const element = elementRef.current

        observe(element)

        return () => {
            unobserve(element)
        }
    }, [observe, unobserve])

    return (
        <footer
            ref={elementRef}
            id="contact"
            data-id="contact"
            className="landing-footer landing-container"
        >
            <section
                className={`${
                    VarelaRound.className
                } ${
                    "d-grid grid-cols-md-4 grid-cols-lg-5 grid-cols-xxl-7 gap-5 contact"
                }`}
            >
                <section>
                    { logo }
                    <div className="px-3">
                        <p className="mb-4">Follow Us On:</p>
                        <div className="d-flex flex-wrap gap-3">
                            <Link
                                href="https://www.instagram.com/lyfe.foto"
                                target="_blank"
                                className="text-dark"
                            >
                                <PlainInstagram
                                    width="1.5rem"
                                    height="1.5rem"
                                />
                            </Link>
                            <Link
                                href="https://www.facebook.com/lyfefoto/"
                                target="_blank"
                                className="text-dark"
                            >
                                <PlainFacebook
                                    width="1.5rem"
                                    height="1.5rem"
                                />
                            </Link>
                        </div>
                    </div>
                </section>
                <section 
                    className="grid-span-md-3 grid-span-lg-4 grid-span-xxl-6"
                >
                    <h2>Contact Us</h2>
                    { isLoading ? (
                        <></>
                    ) : error || data?.status?.code != 200 ? (
                        <div className="text-center">
                            Failed to fetch the data, please check your connection
                        </div>
                    ) : (
                        <Swiper
                            modules={[Pagination, Autoplay, Grid]}
                            spaceBetween={64}
                            slidesPerView={1}
                            grid={{
                                rows: 1,
                                fill: 'row'
                            }}
                            breakpoints={{ 
                                768: { 
                                    slidesPerView: 2,
                                    grid: {
                                        rows: 1
                                    }
                                }, 
                                1200: { 
                                    slidesPerView: 3,
                                    grid: {
                                        rows: 2
                                    }
                                }, 
                                1400: { 
                                    slidesPerView: 4,
                                    grid: {
                                        rows: 2
                                    }
                                }, 
                            }}
                            pagination={{
                                clickable: true,
                                dynamicBullets: true
                            }}
                            autoplay={{
                                delay: 5000
                            }}
                            className="w-100"
                        >
                            {  data.result?.map((item) => (
                                <SwiperSlide key={`item-${item.id}`}>
                                    <section>
                                        <h3>{ item.name }</h3>
                                        <div className="d-flex gap-2 align-items-start">
                                            <MapPin
                                                size="1.25rem"
                                                className="text-primary flex-shrink-0 flex-grow-0 pt-1"
                                            />
                                            <p className={`text-break ${NunitoSans.className}`}>
                                                { item.address }
                                            </p>
                                        </div>
                                        <div className="d-flex gap-2 align-items-start">
                                            <Phone
                                                size="1.25rem"
                                                className="text-primary flex-shrink-0 flex-grow-0 pt-1"
                                            />
                                            <p className={`text-break ${NunitoSans.className}`}>
                                                { item.phone }
                                            </p>
                                        </div>
                                        <div className="d-flex gap-2 align-items-start">
                                            <Mail
                                                size="1.25rem"
                                                className="text-primary flex-shrink-0 flex-grow-0 pt-1"
                                            />
                                            <p className={`text-break ${NunitoSans.className}`}>
                                                { item.email || '-' }
                                            </p>
                                        </div>
                                    </section>
                                </SwiperSlide>
                            )) }
                        </Swiper>
                    ) }
                </section>
            </section>
            <hr className="normal" />
            <section
                className={`${
                    "copyright text-center text-dark"
                } ${
                    Inter.className
                }`}
            >
                <p>Copyright ©2024 - 2026 Lyfe Foto. All Rights Reserved. Design & Development By Harmonya Indonesia</p>
                <p className="mb-1">
                    This site is protected by reCAPTCHA and the Google{' '}
                    <Link target="_blank" href="https://policies.google.com/privacy">Privacy Policy</Link> 
                    {' '}and{' '}
                    <Link target="_blank" href="https://policies.google.com/terms">Terms of Service</Link> 
                    {' '}apply.
                </p>
                <p className="fs-7 text-grey-700">Version { process.env.version }</p>
            </section>
        </footer>
    )
}