
import React from "react";

function getColor(selectedStation, station) {
    return station === selectedStation ? "red" : "steelblue";
}

function Bars(props) {
    const {data, xScale, yScale, height, selectedStation, setSelectedStation} = props;

    const onMouseEnter = (station) => {
        setSelectedStation(station);
    };

    const onMouseOut = () => {
        setSelectedStation(null);
    };

    //Note: 
    //the if(data){...} means when data is not null, the component will return the bars; otherwise, it returns <g></g>
    //we use the if ... else ... in this place so that the code can work with the SSR in Next.js;
    if(data){
        return <g>
            {data.map((d, i) => (
                <rect
                    key={i}
                    x={xScale(d.station)}
                    y={yScale(d.start)}
                    width={xScale.bandwidth()}
                    height={height - yScale(d.start)}
                    fill={getColor(selectedStation, d.station)}
                    stroke="black"
                    strokeWidth={0.5}
                    shapeRendering="crispEdges"
                    onMouseEnter={() => onMouseEnter(d.station)}
                    onMouseOut={onMouseOut}
                />
            ))}
            </g>
    } else {
        return <g></g>
    }
}

export default Bars
