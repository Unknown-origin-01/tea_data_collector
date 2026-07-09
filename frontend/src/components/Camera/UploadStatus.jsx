export default function UploadStatus({ status }) {

    if (status === "idle") return null;

    let message = "";
    let className = "upload-status";

    switch (status) {
        case "uploading":
            message = "Uploading sample...";
            className += " uploading";
            break;

        case "success":
            message = "✅ Sample uploaded successfully!";
            className += " success";
            break;

        case "error":
            message = "❌ Upload failed.";
            className += " error";
            break;

        default:
            return null;
    }

    return (
        <div className={className}>
            <h2>{message}</h2>
        </div>
    );
}