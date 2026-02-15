import React, { useEffect, useRef } from "react";
import mermaid from "mermaid";

const Mermaid = ({ chart }) => {
  const ref = useRef(null);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: true,
      // 'base' થીમ વાપરીને આપણે કસ્ટમ કલર આપીશું
      theme: "base",
      securityLevel: "loose",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      
      themeVariables: {
        primaryColor: '#ffecb3', // Main Node Yellow
        primaryTextColor: '#333',
        primaryBorderColor: '#ffca28',
        lineColor: '#F44336', // Connection Line Color
        
        // આ કલર્સ અલગ અલગ લેવલના નોડ્સને રંગીન બનાવશે
        secondaryColor: '#bbdefb', // Blue
        tertiaryColor: '#c8e6c9',  // Green
        quaternaryColor: '#e1bee7', // Purple
        
        // Background and Borders
        mainBkg: '#ffffff',
        nodeBorder: '#333',
        clusterBkg: '#fff',
        titleColor: '#333'
      },
      
      mindmap: {
        useMaxWidth: false,
        padding: 40, // ગ્રાફ છૂટો છૂટો દેખાશે
      }
    });

    if (ref.current && chart) {
      ref.current.removeAttribute("data-processed");
      ref.current.innerHTML = chart;
      
      mermaid.run({
        nodes: [ref.current],
      }).catch((e) => {
        console.error("Mermaid Design Error:", e);
        ref.current.innerHTML = "<p style='color:red; text-align:center;'>Graph loading...</p>";
      });
    }
  }, [chart]);

  return (
    <div 
      className="mermaid" 
      ref={ref} 
      style={{ 
        width: "100%", 
        minHeight: "500px", 
        display: "flex", 
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to right, #ffffff, #f8f9fa)", // પાછળ આછું શેડિંગ
        borderRadius: "20px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.15)", // મસ્ત 3D Shadow
        padding: "30px",
        border: "1px solid #e2e8f0",
        overflow: "auto"
      }}
    />
  );
};

export default Mermaid;