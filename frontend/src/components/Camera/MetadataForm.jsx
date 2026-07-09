import { useState } from "react";

export default function MetadataForm({ onSubmit, onCancel }) {

    const [formData, setFormData] = useState({

        teaType: "",
        collector: "",
        location: "",
        lighting: "Natural",
        remarks: "",
        device: navigator.userAgent

    });

    function handleChange(e){

        setFormData({

            ...formData,
            [e.target.name]: e.target.value

        });

    }

    function handleSubmit(e){

        e.preventDefault();

        onSubmit(formData);

    }

    return(

        <div className="metadata-overlay">

            <form
                className="metadata-form"
                onSubmit={handleSubmit}
            >

                <h2>Tea Sample Metadata</h2>

                <input
                    name="teaType"
                    placeholder="Tea Type"
                    onChange={handleChange}
                    required
                />

                <input
                    name="collector"
                    placeholder="Collector"
                    onChange={handleChange}
                    required
                />

                <input
                    name="location"
                    placeholder="Location"
                    onChange={handleChange}
                    required
                />

                <select
                    name="lighting"
                    onChange={handleChange}
                >

                    <option>Natural</option>
                    <option>Artificial</option>

                </select>

                <textarea
                    name="remarks"
                    placeholder="Remarks"
                    rows="4"
                    onChange={handleChange}
                />

                <div className="metadata-buttons">

                    <button
                        type="button"
                        className="retake-btn"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="continue-btn"
                    >
                        Upload
                    </button>

                </div>

            </form>

        </div>

    );

}