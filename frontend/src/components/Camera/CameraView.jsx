import { useEffect, useRef, useState } from "react";
import CameraOverlay from "./CameraOverlay";

export default function CameraView({ onCapture }) {

    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const streamRef = useRef(null);

    const [cameraReady, setCameraReady] = useState(false);

    useEffect(() => {

        let mounted = true;

        async function startCamera() {

            try {

                const stream = await navigator.mediaDevices.getUserMedia({

                    video: {
                        facingMode: "environment"
                    },
                    audio: false

                });

                if (!mounted) return;

                streamRef.current = stream;

                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }

            } catch (err) {

                console.error(err);

            }

        }

        startCamera();

        return () => {

            mounted = false;

            streamRef.current?.getTracks().forEach(track => track.stop());

        };

    }, []);

    function captureImage() {

        const video = videoRef.current;
        const canvas = canvasRef.current;

        if (!cameraReady) return;

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const ctx = canvas.getContext("2d");

        ctx.drawImage(video, 0, 0);

        canvas.toBlob((blob) => {

            if (!blob) return;

            onCapture(blob);

        }, "image/png");

    }

    return (

        <div className="camera-wrapper">

            <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                onLoadedMetadata={() => setCameraReady(true)}
            />

            <CameraOverlay />

            <canvas
                ref={canvasRef}
                style={{ display: "none" }}
            />

            <button
                className="capture-btn"
                onClick={captureImage}
                disabled={!cameraReady}
            >
                {cameraReady ? "📷 Capture" : "Loading Camera..."}
            </button>

        </div>

    );

}