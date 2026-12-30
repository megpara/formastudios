
import Link from "next/link";

export default function Header() {
    return (
        <div className="flex justify-between">
            <div className="font-display tracking-normal h2 site-logo z-50">
                <Link href="/">
                    FormaStudios
                </Link>
            </div>

            <div className="flex justify-center gap-12 text-sm font-display">
                <Link href="/about">About</Link>
                <Link href="/services">Services</Link>
            </div>
        </div>
    );
}
