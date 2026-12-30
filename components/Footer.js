import Timestamp from "./Timestamp";

export default function Footer() {
    return (
        <div className="flex text-sm font-serif justify-between w-full">
            <div className="flex flex-col">
                <div className="font-display uppercase text-xs">
                    Contact
                </div>
                <div>Email</div>
            </div>

            <div className="flex flex-col">
                <Timestamp />
                <>Los Angeles, CA</>
            </div>
        </div>
    )
}