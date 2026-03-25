function YAxis(props){
    const { yScale, height, axisLable } = props;
    if(yScale){
        const tickValues = typeof(yScale.ticks) === "function" ? yScale.ticks() : yScale.domain();

        return <g>
            <line x1={0} x2={0} y1={0} y2={height} stroke="black" strokeWidth={1} />
            {tickValues.map((tickValue, i) => (
                <g key={i} transform={`translate(0, ${yScale(tickValue)})`}>
                    <line x2={-12} stroke="black" strokeWidth={1} />
                    <text
                        style={{
                            textAnchor: "end",
                            fontSize: "10px",
                            fontFamily: "sans-serif"
                        }}
                        x={-16}
                        dy="0.32em"
                    >
                        {tickValue}
                    </text>
                </g>
            ))}

            <text
                style={{
                    textAnchor:'end',
                    fontSize:'17px',
                    fontFamily: "sans-serif"
                }}
                transform={`translate(30, 0)rotate(-90)`}
            >
                {axisLable}
            </text>
        </g>
    } else {
        return <g></g>
    }

}

export default YAxis
