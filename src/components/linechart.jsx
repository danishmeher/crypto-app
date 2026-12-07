import React, { useEffect, useState } from "react";
import Chart from "react-google-charts";

const Linechart = ({ historicalData }) => {
  const [data, setdata] = useState([["Date", "Prices"]]);

  useEffect(() => {
    const datacopy = [["Date", "Prices"]];
    if (historicalData?.prices) {
      historicalData.prices.forEach((item) => {
        const formattedDate = new Date(item[0]).toLocaleDateString(undefined, {
          month: "short",
          day: "numeric",
        });
        datacopy.push([formattedDate, item[1]]);
      });
      setdata(datacopy);
    }
  }, [historicalData]);

  return (
    <Chart chartType="LineChart" data={data} height="100%" legendToggle />
  );
};

export default Linechart;
