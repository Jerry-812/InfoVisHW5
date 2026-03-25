//`<XAxis />` has the following properties,
// - xScale: the scale of the x-axis
// - height: the height of the scatter plot
// - width: the width of the scatter plot
// - axisLabel: the name of the axis
// - `<YAxis />` has the following properties,
// - yScale: the scale of y-axis
// - height: the height of the scatter plot
// - axisLabel: the name of the axis
// - **`<Points />`**: it is defined in the module points.js. The radius of each `<circle />` is 5 and the color is `steelblue`, and the `<Points />` has the following properties,
// - data: the data items
// - xScale: the scale for the x coordinate
// - yScale: the scale for the y coordinate

 
function XAxis(props){
    const { xScale, height, width, axisLable } = props;
    //Note:
    //1. XAxis works for two cases: the xScale is linear (i.e., scatter plot) and the xScalse is discrete (i.e., bar chart)
    //2. you can use typeof(xScale.domain()[0]) to decide the return value
    //3. if typeof(xScale.domain()[0]) is a number, xScale is a linear scale; if it is a string, it is a scaleBand.
    
    if(xScale) {
        const domain0 = xScale.domain()[0];
        const isLinear = typeof(domain0) === "number";
        const tickValues = isLinear ? xScale.ticks() : xScale.domain();

        return <g>
            <line x1={0} x2={width} y1={height} y2={height} stroke="black" strokeWidth={1} />
            {tickValues.map((tickValue, i) => {
                const x = isLinear ? xScale(tickValue) : xScale(tickValue) + xScale.bandwidth() / 2;
                return (
                    <g key={i} transform={`translate(${x}, ${height})`}>
                        {isLinear ? <line y2={6} stroke="black" strokeWidth={1} /> : null}
                        {isLinear ? (
                            <text
                                style={{
                                    textAnchor: "middle",
                                    fontSize: "10px",
                                    fontFamily: "sans-serif"
                                }}
                                y={9}
                                dy="0.71em"
                            >
                                {tickValue}
                            </text>
                        ) : (
                            <text
                                style={{
                                    textAnchor: "start",
                                    fontSize: "9px",
                                    fontFamily: "sans-serif"
                                }}
                                x={3}
                                dy="0.32em"
                                transform="rotate(75)"
                            >
                                {tickValue}
                            </text>
                        )}
                    </g>
                );
            })}
            {axisLable ? (
                <text
                    style={{
                        textAnchor: "end",
                        fontSize: "17px",
                        fontFamily: "sans-serif"
                    }}
                    x={width}
                    y={height - 10}
                >
                    {axisLable}
                </text>
            ) : null}
        </g>
    }else {
    return <g></g>
}
}

export default XAxis
