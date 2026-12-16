import { useState, useEffect } from "react";

export default function Timestamp() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => {
        setTime(new Date());
        }, 1000);
    
        return () => clearInterval(interval);
    }, []);
    
    return (
        <div className="font-display text-xs">
        {time.toLocaleTimeString("en-US", { 
            timeZone: "America/Los_Angeles", 
            hour: "2-digit", 
            minute: "2-digit", 
            second: "2-digit",
            hour12: true 
        })}
        </div>
    );
}
