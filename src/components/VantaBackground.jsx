import React, { useEffect, useRef } from "react";
import { color2Rgb } from "vanta/src/helpers";

const VantaBackground = () => {
    const vantaRef = useRef(null);
    const effect = useRef(null);

    useEffect(() => {
        const script = document.createElement("script");
        script.src =
"https://cdn.jsdelivr.net/gh/tengbao/vanta/dist/vanta.net.min.js"
        script.async = true;
        document.body.appendChild(script);

        script.onload = () => {
            if (!effect.current && window.VANTA) {
              effect.current = window.VANTA.NET({
    el: vantaRef.current,
    mouseControls: true,
    touchControls: true,
    minHeight: 200.0,
    minWidth: 200.0,
    scale: 1.0,
    scaleMobile: 1.0,
    backgroundColor: "black",  // پس‌زمینه تیره‌تر
    color: "#8A2BE2",
    points: 12,                // تعداد نقاط شبکه (می‌تونی زیاد یا کم کنی)
    spacing: 20     
              // فاصله نقاط از هم
});


            }
        };

        return () => {
            if (effect.current) effect.current.destroy();
            document.body.removeChild(script);
        };
    }, []);

    return (
        <div
            ref={vantaRef}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                zIndex: -1,
            }}
        />
    );
};

export default VantaBackground;
