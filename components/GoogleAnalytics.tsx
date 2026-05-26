"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

const GA_ID = "G-P6YSYWGWCT";

declare global {
    interface Window {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        dataLayer: any[];
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        gtag: (...args: any[]) => void;
    }
}

export default function GoogleAnalytics() {
    const pathname = usePathname();
    const isAdmin = pathname?.startsWith("/admin") ?? false;

    useEffect(() => {
        if (isAdmin) return;
        if (typeof window.gtag !== "function") return;
        window.gtag("config", GA_ID, { page_path: pathname });
    }, [pathname, isAdmin]);

    if (isAdmin) return null;

    return (
        <>
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
                strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${GA_ID}', { send_page_view: false });
                `}
            </Script>
        </>
    );
}