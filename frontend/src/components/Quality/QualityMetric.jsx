export default function QualityMetric({

    title,
    value,
    status,
    color

}) {

    return (

        <div className="quality-metric">

            <h4>{title}</h4>

            <p
                style={{
                    color,
                    fontWeight: "bold"
                }}
            >
                {status}
            </p>

            {
                value !== undefined &&
                <small>{value}</small>
            }

        </div>

    );

}