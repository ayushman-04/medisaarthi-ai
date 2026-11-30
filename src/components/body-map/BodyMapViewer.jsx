import React, { useRef, useState, Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Html } from '@react-three/drei';
import Human3DModel from './Human3DModel';
import { BODY_REGIONS } from '../../data/symptomsData';
import { 
  RotateCw, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Eye, 
  HelpCircle,
  Activity,
  Layers,
  Sparkles,
  Maximize2
} from 'lucide-react';

// Fallback 2D Anatomical Map if WebGL fails
function Anatomical2DFallback({ selectedRegions, hoveredRegion, onSelectRegion, onHoverRegion }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-slate-50 to-blue-50/50 rounded-2xl border border-blue-100">
      <div className="text-center mb-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-medical-light text-navy mb-2">
          <Layers className="w-3.5 h-3.5 text-teal" /> Interactive 2D Anatomical Map
        </span>
        <p className="text-xs text-slate-500">Tap or click any anatomical zone to map your symptoms</p>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 max-w-xl w-full">
        {BODY_REGIONS.map(region => {
          const isSelected = selectedRegions.includes(region.id);
          const isHovered = hoveredRegion === region.id;
          return (
            <button
              key={region.id}
              onClick={() => onSelectRegion(region.id)}
              onMouseEnter={() => onHoverRegion(region.id)}
              onMouseLeave={() => onHoverRegion(null)}
              className={`p-3 rounded-xl text-left border transition-all duration-200 relative ${
                isSelected 
                  ? 'bg-teal text-white border-teal shadow-md shadow-teal/20 scale-[1.02]' 
                  : isHovered
                  ? 'bg-blue-50 border-medical text-navy shadow-sm'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-medical/40'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold truncate">{region.name}</span>
                {isSelected && <span className="w-2 h-2 rounded-full bg-white animate-pulse" />}
              </div>
              <p className={`text-[10px] truncate ${isSelected ? 'text-teal-100' : 'text-slate-400'}`}>
                {region.category}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function BodyMapViewer({
  selectedRegions = [],
  hoveredRegion,
  onHoverRegion,
  onSelectRegion,
  className = ''
}) {
  const controlsRef = useRef();
  const [cameraView, setCameraView] = useState('front');
  const [autoRotate, setAutoRotate] = useState(false);
  const [webGLFailed, setWebGLFailed] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(4.8);

  const activeRegionData = BODY_REGIONS.find(r => r.id === (hoveredRegion || selectedRegions[selectedRegions.length - 1]));

  // Check WebGL availability
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setWebGLFailed(true);
      }
    } catch (e) {
      setWebGLFailed(true);
    }
  }, []);

  const handleCameraPreset = (view) => {
    setCameraView(view);
    if (!controlsRef.current) return;

    switch (view) {
      case 'front':
        controlsRef.current.reset();
        controlsRef.current.object.position.set(0, 0.4, 4.8);
        break;
      case 'back':
        controlsRef.current.reset();
        controlsRef.current.object.position.set(0, 0.4, -4.8);
        break;
      case 'left':
        controlsRef.current.reset();
        controlsRef.current.object.position.set(-4.8, 0.4, 0);
        break;
      case 'right':
        controlsRef.current.reset();
        controlsRef.current.object.position.set(4.8, 0.4, 0);
        break;
      default:
        controlsRef.current.reset();
        controlsRef.current.object.position.set(0, 0.4, 4.8);
    }
    controlsRef.current.target.set(0, 0.2, 0);
    controlsRef.current.update();
  };

  const handleZoom = (delta) => {
    if (!controlsRef.current) return;
    const current = controlsRef.current.object.position.length();
    const newDist = Math.max(2.4, Math.min(8.0, current + delta));
    controlsRef.current.object.position.normalize().multiplyScalar(newDist);
    controlsRef.current.update();
  };

  const handleResetCamera = () => {
    handleCameraPreset('front');
  };

  if (webGLFailed) {
    return (
      <Anatomical2DFallback
        selectedRegions={selectedRegions}
        hoveredRegion={hoveredRegion}
        onSelectRegion={onSelectRegion}
        onHoverRegion={onHoverRegion}
      />
    );
  }

  return (
    <div className={`relative w-full h-[540px] md:h-[620px] rounded-3xl overflow-hidden bg-gradient-to-b from-[#0F2648] via-[#153B72] to-[#0A1B36] border border-blue-900/40 shadow-2xl ${className}`}>
      {/* 3D Canvas Scene */}
      <Canvas
        className="w-full h-full cursor-grab active:cursor-grabbing"
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onError={() => setWebGLFailed(true)}
      >
        <PerspectiveCamera makeDefault position={[0, 0.4, 4.8]} fov={45} />
        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          enableZoom={true}
          minDistance={2.2}
          maxDistance={7.5}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={Math.PI / 3.5}
          autoRotate={autoRotate}
          autoRotateSpeed={1.8}
          dampingFactor={0.08}
          target={[0, 0.2, 0]}
        />

        {/* Studio Lighting Setup */}
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 8, 5]} intensity={2.2} color="#FFFFFF" />
        <directionalLight position={[-4, -4, -4]} intensity={1.1} color="#3478C8" />
        <pointLight position={[0, 3, 2]} intensity={2.0} color="#159C9A" distance={8} />
        <pointLight position={[0, -2, -2]} intensity={1.2} color="#38BDF8" distance={6} />

        <Suspense fallback={null}>
          <Human3DModel
            selectedRegions={selectedRegions}
            hoveredRegion={hoveredRegion}
            onHoverRegion={onHoverRegion}
            onSelectRegion={onSelectRegion}
          />
        </Suspense>
      </Canvas>

      {/* Top Floating Overlay: Active Region Tag & Info */}
      <div className="absolute top-4 left-4 right-4 pointer-events-none flex items-center justify-between">
        <div className="pointer-events-auto flex items-center gap-2 bg-navy-dark/85 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10 text-white shadow-lg">
          <div className="w-2.5 h-2.5 rounded-full bg-teal animate-ping" />
          <div>
            <span className="text-[11px] uppercase tracking-wider text-teal-light block font-semibold">
              3D Interactive Model
            </span>
            <span className="text-xs font-medium text-slate-200">
              {activeRegionData ? `Focused: ${activeRegionData.name} (${activeRegionData.category})` : 'Hover or Click body zones'}
            </span>
          </div>
        </div>

        <div className="pointer-events-auto hidden sm:flex items-center gap-1.5 bg-navy-dark/85 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-white text-xs">
          <span className="text-teal font-semibold">{selectedRegions.length}</span>
          <span className="text-slate-300">region{selectedRegions.length !== 1 ? 's' : ''} mapped</span>
        </div>
      </div>

      {/* Left Control Bar: Camera Presets */}
      <div className="absolute left-4 bottom-5 flex flex-col gap-1.5 bg-navy-dark/90 backdrop-blur-md p-1.5 rounded-2xl border border-white/10 shadow-xl z-10">
        <div className="px-2 py-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wider text-center">
          Views
        </div>
        <button
          onClick={() => handleCameraPreset('front')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
            cameraView === 'front' 
              ? 'bg-teal text-white shadow-sm' 
              : 'text-slate-300 hover:bg-white/10 hover:text-white'
          }`}
          title="Front View"
        >
          Front
        </button>
        <button
          onClick={() => handleCameraPreset('back')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
            cameraView === 'back' 
              ? 'bg-teal text-white shadow-sm' 
              : 'text-slate-300 hover:bg-white/10 hover:text-white'
          }`}
          title="Back View"
        >
          Back
        </button>
        <button
          onClick={() => handleCameraPreset('left')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
            cameraView === 'left' 
              ? 'bg-teal text-white shadow-sm' 
              : 'text-slate-300 hover:bg-white/10 hover:text-white'
          }`}
          title="Left View"
        >
          Left
        </button>
        <button
          onClick={() => handleCameraPreset('right')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
            cameraView === 'right' 
              ? 'bg-teal text-white shadow-sm' 
              : 'text-slate-300 hover:bg-white/10 hover:text-white'
          }`}
          title="Right View"
        >
          Right
        </button>
      </div>

      {/* Right Control Bar: Zoom & Orbit Controls */}
      <div className="absolute right-4 bottom-5 flex flex-col gap-1.5 bg-navy-dark/90 backdrop-blur-md p-1.5 rounded-2xl border border-white/10 shadow-xl z-10">
        <button
          onClick={() => handleZoom(-0.6)}
          className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={() => handleZoom(0.6)}
          className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={handleResetCamera}
          className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all"
          title="Reset Camera"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className={`p-2 rounded-xl transition-all ${
            autoRotate 
              ? 'bg-teal text-white shadow-sm' 
              : 'text-slate-300 hover:text-white hover:bg-white/10'
          }`}
          title="Toggle 360° Auto Rotation"
        >
          <RotateCw className={`w-4 h-4 ${autoRotate ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Bottom Center Guidance Pill */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 pointer-events-none hidden md:flex items-center gap-2 bg-navy-dark/75 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 text-[11px] text-slate-300">
        <Sparkles className="w-3.5 h-3.5 text-teal" />
        <span>Drag to rotate 360° • Scroll or use buttons to zoom • Click parts to select</span>
      </div>
    </div>
  );
}
