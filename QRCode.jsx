import { useState } from "react";

export const QRCode = () => {
  const [img, setImg] = useState("");
  const [loading, setLoading] = useState(false);
  const [qrData, setQrData] = useState("https://www.youtube.com/");
  const [qrSize, setQrSize] = useState("150")
  // console.log(arr)
  async function generateQR() {
    // alert("Hi")
    setLoading(true);
    try {
      const url = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`;
      setImg(url);
    } catch (error) {
      console.error("Error generating QR Code", error);
    }
    finally {
      setLoading(false);
    }
  }

  function downloadQr() {
    // alert("Welcome " + name)
fetch(img).then((response)=>response.blob()).then((blob)=>{
  const link = document.createElement("a");
  link.href=URL.createObjectURL(blob);
  link.download="QR IMAGE.avif";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});
  }
  return (
    <div className="app-container">
      <h1>QR CODE GENERATOR</h1>
      {loading && <p>Please wait...</p>}
     { img && <img src={img} className="qr-code-image" />}
      <div>
        <label htmlFor="dataInput" className="input-label">Data for QR code</label>
        <input type="text" value={qrData} id="dataInput" placeholder="Enter data for QR code" onChange={(e)=>setQrData(e.target.value)} />
        <label htmlFor="dataInput" className="input-label">Image size (e.g., 150):</label>
        <input type="text" value={qrSize} onChange={(e)=>setQrSize(e.target.value)} id="sizeInput" placeholder="Enter Image size" />
        <button className="generate-button" disabled={loading} onClick={generateQR} >Generate QR Code</button>
        <button className="download-button" onClick={downloadQr} >Download QR Code</button>
      </div>
      <p className="footer">Designed By <a href="https://github.com/dharshinig-tech"> Dharshini</a></p>
    </div>
  )
};
