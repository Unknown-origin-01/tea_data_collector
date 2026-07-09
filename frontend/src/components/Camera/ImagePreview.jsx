export default function ImagePreview({

    imageUrl,
    onRetake,
    onContinue

}) {

    return (

        <div className="camera-wrapper">

            <img
                src={imageUrl}
                alt="Preview"
                className="preview-image"
            />

            <div className="preview-buttons">

                <button
                    className="retake-btn"
                    onClick={onRetake}
                >
                    Retake
                </button>

                <button
                    className="continue-btn"
                    onClick={onContinue}
                >
                    Continue
                </button>

            </div>

        </div>

    );

}