
import React from "react";

function getColor(selectedStation, station) {
    return station === selectedStation ? "red" : "steelblue";
}

function getRadius(selectedStation, station) {
    return station === selectedStation ? 10 : 5;
}

function Points(props) {
    const {
        data,
        xScale,
        yScale,
        height,
        width,
        selectedStation,
        setSelectedStation,
        setTooltipX,
        setTooltipY
    } = props;

    const onMouseEnter = (station, event) => {
        setSelectedStation(station);
        setTooltipX(event.pageX);
        setTooltipY(event.pageY);
    };

    const onMouseOut = () => {
        setSelectedStation(null);
        setTooltipX(null);
        setTooltipY(null);
    };

    const selectedPoint = data ? data.find(d => d.station === selectedStation) : null;

    //Note: 
    //the if(data){...} means when data is not null, the component will return the points; otherwise, it returns <g></g>
    //we use the if ... else ... in this place so that the code can work with the SSR in Next.js;
    if(data){
        return <g>
        {data.map((d, i) => (
            <circle
                key={i}
                cx={xScale(d.tripdurationS)}
                cy={yScale(d.tripdurationE)}
                r={getRadius(selectedStation, d.station)}
                fill={getColor(selectedStation, d.station)}
                stroke="#1f1f1f"
                strokeWidth={1}
                onMouseEnter={(event) => onMouseEnter(d.station, event)}
                onMouseOut={onMouseOut}
            />
        ))}
        {selectedStation ? (
            <rect
                x={0}
                y={0}
                width={width}
                height={height}
                fill="yellow"
                opacity={0.45}
                pointerEvents="none"
            />
        ) : null}
        {selectedPoint ? (
            <circle
                cx={xScale(selectedPoint.tripdurationS)}
                cy={yScale(selectedPoint.tripdurationE)}
                r={getRadius(selectedStation, selectedPoint.station)}
                fill={getColor(selectedStation, selectedPoint.station)}
                stroke="#1f1f1f"
                strokeWidth={1}
                pointerEvents="none"
            />
        ) : null}
        </g>
    } else {
        return <g></g>
    }
}

export default Points
