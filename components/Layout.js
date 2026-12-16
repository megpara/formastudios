import Head from "next/head";
import "../app/globals.css";

export default function Layout({ children }) {
    return (
        <div className="w-full h-full relative">
            <Head>
                <link rel="stylesheet" href="https://use.typekit.net/hhl4qsr.css" />
            </Head>
            <div className="child w-full h-full p-8">
            {children}
            </div>
        </div>
    )
}