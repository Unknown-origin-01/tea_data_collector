export function getBrightnessStatus(brightness) {

    brightness = Number(brightness);

    if (brightness < 70) {

        return {
            text: "Too Dark",
            color: "#d32f2f"
        };

    }

    if (brightness < 110) {

        return {
            text: "Slightly Dark",
            color: "#f9a825"
        };

    }

    if (brightness < 190) {

        return {
            text: "Good",
            color: "#2e7d32"
        };

    }

    if (brightness < 230) {

        return {
            text: "Bright",
            color: "#f9a825"
        };

    }

    return {

        text: "Overexposed",
        color: "#d32f2f"

    };

}