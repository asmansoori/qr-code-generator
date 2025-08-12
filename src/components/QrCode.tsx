export default function QrCode() {
  return (
    <>
      <h2>QR Code Generator</h2>
      <div className="text-box">
        <input type="text" placeholder="Enter text to encode"/>
        <button>Generate</button>
      </div>
      <div className="extra=box">
        <h3>Background Color:</h3>
        <input type="color" />
      </div>
      <div className="extra=box">
        <h3>Dimensions:</h3>
        <input type="range" min="200" max="600"/>
      </div>
      <div className="output-box">
        <a href="">
            <button type="button">Download</button>
        </a>
      </div>
    </>
  );
}
