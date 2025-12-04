import { useState, useRef, useEffect } from 'react';
import { frame1Base64, frame2Base64, frame3Base64, frame4Base64, frame5Base64, frame6Base64 } from './FramePlaceholders';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [photo, setPhoto] = useState<string | null>(null);
  const [measurement, setMeasurement] = useState({ left: { sphere: '', cylinder: '', axis: '' }, right: { sphere: '', cylinder: '', axis: '' } });
  const [selectedFrame, setSelectedFrame] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Sample frames data
  const sampleFrames = [
    { id: 1, name: 'Classic Rectangle', price: '$120', image: frame1Base64 },
    { id: 2, name: 'Retro Round', price: '$95', image: frame2Base64 },
    { id: 3, name: 'Sport Aviator', price: '$150', image: frame3Base64 },
    { id: 4, name: 'Designer Cat-eye', price: '$180', image: frame4Base64 },
    { id: 5, name: 'Minimalist Square', price: '$110', image: frame5Base64 },
    { id: 6, name: 'Bold Oversized', price: '$135', image: frame6Base64 },
  ];

  // Initialize camera
  useEffect(() => {
    if (showCamera && videoRef.current) {
      const startCamera = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (err) {
          console.error('Error accessing camera:', err);
          alert('Could not access camera. Please check permissions.');
        }
      };
      startCamera();
    }
    
    return () => {
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, [showCamera]);

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height);
        const imageData = canvasRef.current.toDataURL('image/png');
        setPhoto(imageData);
        setShowCamera(false);
        
        // Stop camera stream
        if (videoRef.current.srcObject) {
          const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
          tracks.forEach(track => track.stop());
        }
      }
    }
  };

  const startCamera = () => {
    setShowCamera(true);
    setPhoto(null);
  };

  const resetCamera = () => {
    setShowCamera(false);
    setPhoto(null);
    if (videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
    }
  };

  const handleMeasurementChange = (eye: 'left' | 'right', field: 'sphere' | 'cylinder' | 'axis', value: string) => {
    setMeasurement(prev => ({
      ...prev,
      [eye]: {
        ...prev[eye],
        [field]: value
      }
    }));
  };

  return (
    <div className="app">
      <header className="header">
        <h1>✨ Vision Optics</h1>
        <nav>
          <button 
            className={activeTab === 'home' ? 'active' : ''} 
            onClick={() => setActiveTab('home')}
          >
            Home
          </button>
          <button 
            className={activeTab === 'frames' ? 'active' : ''} 
            onClick={() => setActiveTab('frames')}
          >
            Frames
          </button>
          <button 
            className={activeTab === 'measure' ? 'active' : ''} 
            onClick={() => setActiveTab('measure')}
          >
            Measure Lenses
          </button>
          <button 
            className={activeTab === 'tryon' ? 'active' : ''} 
            onClick={() => setActiveTab('tryon')}
          >
            Virtual Try-On
          </button>
        </nav>
      </header>

      <main className="main-content">
        {activeTab === 'home' && (
          <div className="home-section">
            <h2>Welcome to Vision Optics</h2>
            <p>Your premier destination for high-quality eyewear and precise optical solutions.</p>
            
            <div className="features">
              <div className="feature-card">
                <h3>📸 Photo Capture</h3>
                <p>Capture your facial photo for accurate frame fitting and lens measurements</p>
              </div>
              <div className="feature-card">
                <h3>📐 Lens Measurement</h3>
                <p>Measure your prescription lenses with precision</p>
              </div>
              <div className="feature-card">
                <h3>👓 Virtual Try-On</h3>
                <p>Try on frames virtually before purchasing</p>
              </div>
            </div>
            
            <div className="action-buttons">
              <button className="primary-btn" onClick={startCamera}>Take Photo</button>
              <button 
                className="secondary-btn" 
                onClick={() => setActiveTab('frames')}
              >
                Browse Frames
              </button>
            </div>
          </div>
        )}

        {activeTab === 'frames' && (
          <div className="frames-section">
            <h2>Our Frame Collection</h2>
            <div className="frames-grid">
              {sampleFrames.map(frame => (
                <div 
                  key={frame.id} 
                  className={`frame-card ${selectedFrame === frame.id.toString() ? 'selected' : ''}`}
                  onClick={() => setSelectedFrame(frame.id.toString())}
                >
                  <div className="frame-image-container">
                    <img 
                      src={frame.image} 
                      alt={frame.name} 
                    />
                  </div>
                  <div className="frame-info">
                    <h3>{frame.name}</h3>
                    <p className="price">{frame.price}</p>
                    <button 
                      className={`select-btn ${selectedFrame === frame.id.toString() ? 'selected' : ''}`}
                    >
                      {selectedFrame === frame.id.toString() ? 'Selected' : 'Select'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'measure' && (
          <div className="measure-section">
            <h2>Lens Measurement Tool</h2>
            
            <div className="measurement-controls">
              <button className="primary-btn" onClick={startCamera}>Capture Photo for Measurement</button>
              {photo && (
                <button className="secondary-btn" onClick={resetCamera}>Retake Photo</button>
              )}
            </div>
            
            {showCamera ? (
              <div className="camera-container">
                <div className="camera-view">
                  <video ref={videoRef} autoPlay playsInline />
                  <button className="capture-btn" onClick={capturePhoto}>Capture</button>
                </div>
                <canvas ref={canvasRef} style={{ display: 'none' }} />
              </div>
            ) : photo && (
              <div className="photo-preview">
                <img src={photo} alt="Captured face" />
              </div>
            )}
            
            <div className="prescription-form">
              <h3>Enter Prescription Details</h3>
              
              <div className="eye-section">
                <h4>Right Eye (OD)</h4>
                <div className="input-group">
                  <label>Sphere (SPH):</label>
                  <input 
                    type="text" 
                    placeholder="e.g. -1.25" 
                    value={measurement.right.sphere}
                    onChange={(e) => handleMeasurementChange('right', 'sphere', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>Cylinder (CYL):</label>
                  <input 
                    type="text" 
                    placeholder="e.g. -0.75" 
                    value={measurement.right.cylinder}
                    onChange={(e) => handleMeasurementChange('right', 'cylinder', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>Axis:</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 180" 
                    value={measurement.right.axis}
                    onChange={(e) => handleMeasurementChange('right', 'axis', e.target.value)}
                  />
                </div>
              </div>
              
              <div className="eye-section">
                <h4>Left Eye (OS)</h4>
                <div className="input-group">
                  <label>Sphere (SPH):</label>
                  <input 
                    type="text" 
                    placeholder="e.g. -1.50" 
                    value={measurement.left.sphere}
                    onChange={(e) => handleMeasurementChange('left', 'sphere', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>Cylinder (CYL):</label>
                  <input 
                    type="text" 
                    placeholder="e.g. -0.50" 
                    value={measurement.left.cylinder}
                    onChange={(e) => handleMeasurementChange('left', 'cylinder', e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>Axis:</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 175" 
                    value={measurement.left.axis}
                    onChange={(e) => handleMeasurementChange('left', 'axis', e.target.value)}
                  />
                </div>
              </div>
              
              <button className="primary-btn">Save Prescription</button>
            </div>
          </div>
        )}

        {activeTab === 'tryon' && (
          <div className="tryon-section">
            <h2>Virtual Try-On</h2>
            <p>Select a frame and use your captured photo to try it on virtually.</p>
            
            {selectedFrame ? (
              <div className="tryon-container">
                <div className="tryon-controls">
                  <button className="primary-btn" onClick={startCamera}>Capture New Photo</button>
                  {photo && (
                    <button className="secondary-btn" onClick={resetCamera}>Retake Photo</button>
                  )}
                </div>
                
                {showCamera ? (
                  <div className="camera-view">
                    <video ref={videoRef} autoPlay playsInline />
                    <button className="capture-btn" onClick={capturePhoto}>Capture</button>
                  </div>
                ) : photo ? (
                  <div className="tryon-preview">
                    <img src={photo} alt="Your face" className="face-photo" />
                    {selectedFrame && (
                      <div className="frame-overlay">
                        {/* In a real app, this would overlay the selected frame on the face */}
                        <p>Frame #{selectedFrame} would be overlaid here</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="no-photo">
                    <p>Please capture a photo to try on frames</p>
                    <button className="primary-btn" onClick={startCamera}>Take Photo</button>
                  </div>
                )}
                
                <div className="selected-frame-info">
                  <h3>Selected Frame</h3>
                  {sampleFrames.find(f => f.id.toString() === selectedFrame) && (
                    <div>
                      <p>{sampleFrames.find(f => f.id.toString() === selectedFrame)?.name}</p>
                      <p>Price: {sampleFrames.find(f => f.id.toString() === selectedFrame)?.price}</p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="no-frame-selected">
                <p>Please select a frame from the Frames section first</p>
                <button 
                  className="primary-btn" 
                  onClick={() => setActiveTab('frames')}
                >
                  Browse Frames
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="footer">
        <p>© 2025 Vision Optics. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
