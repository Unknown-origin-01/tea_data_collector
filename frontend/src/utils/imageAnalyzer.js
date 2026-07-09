export async function analyzeImage(blob) {

    const bitmap = await createImageBitmap(blob);

    const canvas = document.createElement("canvas");

    canvas.width = bitmap.width;
    canvas.height = bitmap.height;

    const ctx = canvas.getContext("2d");

    ctx.drawImage(bitmap, 0, 0);

    const { data } = ctx.getImageData(
        0,
        0,
        canvas.width,
        canvas.height
    );

    let totalBrightness = 0;

    let totalR = 0;
    let totalG = 0;
    let totalB = 0;

    const pixels = data.length / 4;

    for (let i = 0; i < data.length; i += 4) {

        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        totalR += r;
        totalG += g;
        totalB += b;

        totalBrightness += (r + g + b) / 3;
    }

    return {

        resolution: `${bitmap.width} × ${bitmap.height}`,

        width: bitmap.width,

        height: bitmap.height,

        fileSize: (blob.size / 1024 / 1024).toFixed(2),

        brightness: (totalBrightness / pixels).toFixed(1),

        averageRGB: {

            r: Math.round(totalR / pixels),

            g: Math.round(totalG / pixels),

            b: Math.round(totalB / pixels)

        }

    };

}