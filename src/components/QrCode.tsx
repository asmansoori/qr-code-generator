import { useEffect, useState } from "react";
import "./QrCode.css";

export default function QrCode() {
  const [inputValue, setInputValue] = useState("");
  const [qrText, setQrText] = useState("");
  const [size, setSize] = useState(400);
  const [bgColor, setBgColor] = useState("#fff");
  const [qrCode, setQrCode] = useState("");

  useEffect(() => {
    // https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Example
    setQrCode(
      `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${qrText}!&bgcolor=${bgColor}`
    );
  }, [qrText, size, bgColor]);

  const handleClick = () => {
    setQrText(inputValue);
  };

  return (
    <>
      <h2>QR Code Generator</h2>
      
      <div className="controls">
        <div className="text-box">
        <input
          type="text"
          placeholder="Enter text to encode"
          onChange={(e) => setInputValue(e.target.value)}
          value={inputValue}
        />
        <button onClick={handleClick}>Generate</button>
      </div>
      <div className="extra=box">
        <h3>Background Color:</h3>
        <input
          type="color"
          onChange={(e) => setBgColor(e.target.value.substring(1))}
          value={bgColor}
        />
      </div>
      <div className="extra=box">
        <h3>Dimensions:</h3>
        <input
          type="range"
          min="200"
          max="600"
          onChange={(e) => setSize(Number(e.target.value))}
          value={size}
        />
      </div>
      </div>

      <div className="output-box">
        {qrCode && (
          <>
            <img src={qrCode} alt="QR Code" />
            <a href={qrCode} download="QRCode">
              <button type="button">Download</button>
            </a>
          </>
        )}
      </div>
    </>
  );
}
