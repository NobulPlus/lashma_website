import React from "react";

/**
 * PowerBIDashboard – a simple page that embeds a Power BI report via an iframe.
 *
 * The iframe parameters are taken directly from the request:
 *   - title: "NEW DASHBOARD UPDATED"
 *   - width: 1140px
 *   - height: 541.25px (preserves aspect ratio)
 *   - src: PowerBI embed URL with reportId and autoAuth enabled
 *   - frameBorder: 0
 *   - allowFullScreen: true
 */
const PowerBIDashboard = () => {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "2rem" }}>
      <iframe
        title="NEW DASHBOARD UPDATED"
        width="1140"
        height="541.25"
        src="https://app.powerbi.com/reportEmbed?reportId=395735b3-7803-4f85-96bb-f0671dacb2de&autoAuth=true&ctid=e32384ca-6ba4-44d6-a220-387dfc40bf3b"
        frameBorder="0"
        allowFullScreen={true}
        style={{ border: 0 }}
      ></iframe>
    </div>
  );
};

export default PowerBIDashboard;

