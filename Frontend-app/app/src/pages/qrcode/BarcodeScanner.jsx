
import { useState, useEffect, useRef } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";
import { Camera, CameraOff } from "lucide-react";

function BarcodeScanner({ onScan }) {
  const videoRef = useRef(null);
  const controlsRef = useRef(null);

  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState("");

  const startScanner = async () => {
    try {
      setError("");

      const reader = new BrowserMultiFormatReader();

      const controls = await reader.decodeFromVideoDevice(
        undefined,
        videoRef.current,
        (result, err) => {
          if (result) {
            const barcode = result.getText();

            onScan(barcode);

            controlsRef.current?.stop();
            setScanning(false);
          }
        }
      );

      controlsRef.current = controls;
      setScanning(true);

    } catch (err) {
      setError("Unable to access camera. Please check permissions.");
      setScanning(false);
    }
  };

  const stopScanner = () => {
    controlsRef.current?.stop();
    controlsRef.current = null;
    setScanning(false);
  };

  useEffect(() => {
    return () => {
      controlsRef.current?.stop();
    };
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-xl font-bold text-gray-800 mb-4">
        Barcode Scanner
      </h2>

      <video
        ref={videoRef}
        className={`w-full rounded-xl bg-black ${
          scanning ? "block" : "hidden"
        }`}
      />

      {error && (
        <p className="text-red-500 text-sm mt-3">{error}</p>
      )}

      <div className="flex gap-3 mt-5">

        {!scanning ? (
          <button
            onClick={startScanner}
            className="flex items-center gap-2 bg-blue-600
            text-white px-5 py-3 rounded-lg hover:bg-blue-700"
          >
            <Camera size={20} />
            Start Scanner
          </button>
        ) : (
          <button
            onClick={stopScanner}
            className="flex items-center gap-2 bg-red-600
            text-white px-5 py-3 rounded-lg hover:bg-red-700"
          >
            <CameraOff size={20} />
            Stop Scanner
          </button>
        )}

      </div>
    </div>
  );
}

export default BarcodeScanner;
