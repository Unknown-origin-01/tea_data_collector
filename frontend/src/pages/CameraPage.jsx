import { useEffect, useState } from "react";

import Navbar from "../components/Layout/Navbar";
import CameraView from "../components/Camera/CameraView";
import ImagePreview from "../components/Camera/ImagePreview";
import MetadataForm from "../components/Camera/MetadataForm";
import UploadStatus from "../components/Camera/UploadStatus";

import { uploadSample } from "../api/sampleApi";

import QualityPanel from "../components/Quality/QualityPanel";

import { analyzeImage } from "../utils/imageAnalyzer";

export default function CameraPage() {

    const [analysis, setAnalysis] = useState(null);
    const [blob, setBlob] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);

    const [showMetadata, setShowMetadata] = useState(false);

    const [uploadStatus, setUploadStatus] = useState("idle");

    async function handleCapture(imageBlob) {

        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
        }

        setBlob(imageBlob);

        setPreviewUrl(URL.createObjectURL(imageBlob));

        try {

            const result = await analyzeImage(imageBlob);

            setAnalysis(result);

        } catch (err) {

            console.error("Image analysis failed:", err);

            setAnalysis(null);

        }

    }

    function handleRetake() {

        setAnalysis(null);
        
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
        }

        setBlob(null);
        setPreviewUrl(null);

        setShowMetadata(false);

        setUploadStatus("idle");
    }

    function handleContinue() {

        setShowMetadata(true);

    }

    async function handleUpload(metadata) {

        try {

            setUploadStatus("uploading");

            await uploadSample(blob, metadata);

            setUploadStatus("success");

            setTimeout(() => {

                handleRetake();

            }, 1500);

        }
        catch (err) {

            console.error(err);

            setUploadStatus("error");

            setTimeout(() => {

                setUploadStatus("idle");

            }, 2000);

        }

    }

    useEffect(() => {

        return () => {

            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }

        };

    }, [previewUrl]);

    return (

        <>

            <Navbar />

            <main className="camera-page">

                <section className="camera-container">

                    {
                        previewUrl ?

                            <ImagePreview

                                imageUrl={previewUrl}

                                onRetake={handleRetake}

                                onContinue={handleContinue}

                            />

                            :

                            <CameraView

                                onCapture={handleCapture}

                            />

                    }

                </section>

                <QualityPanel analysis={analysis} />

            </main>

            {

                showMetadata &&

                <MetadataForm

                    onSubmit={handleUpload}

                    onCancel={() => setShowMetadata(false)}

                />

            }

            <UploadStatus

                status={uploadStatus}

            />

        </>

    );

}