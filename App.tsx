import React, { useState, useRef } from 'react';
import { NAIL_DESIGNS, NAIL_SHAPES } from './constants';
import { NailDesign, NailShape, LoadingState } from './types';
import { generateNailTryOn } from './services/geminiService';
import ComparisonSlider from './components/ComparisonSlider';

// Icon components
const CameraIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-rose-300 mb-2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
  </svg>
);

const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
  </svg>
);

const PinterestLogo = () => (
  <svg className="w-4 h-4 text-red-600" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.399.165-1.495-.69-2.433-2.864-2.433-4.624 0-3.761 2.733-7.229 7.892-7.229 4.144 0 7.365 2.953 7.365 6.899 0 4.117-2.595 7.431-6.199 7.431-1.211 0-2.348-.63-2.738-1.373 0 0-.599 2.282-.744 2.84-.282 1.084-1.064 2.456-1.549 3.235C9.54 19.64 10.75 20 12.017 20c5.858 0 10.607-4.735 10.607-10.582 0-5.86-4.75-10.598-10.607-10.598z"/>
  </svg>
);

const UploadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

export default function App() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [selectedDesign, setSelectedDesign] = useState<NailDesign>(NAIL_DESIGNS[0]);
  const [customDesignImage, setCustomDesignImage] = useState<string | null>(null);
  const [selectedShape, setSelectedShape] = useState<NailShape>(NAIL_SHAPES[0]);
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const referenceInputRef = useRef<HTMLInputElement>(null);

  // Horizontal scroll logic
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const isDraggingRef = useRef(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLoadingState('uploading');
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const result = event.target.result as string;
          setOriginalImage(result);
          setGeneratedImage(null); // Reset previous generation
          setLoadingState('idle');
          setErrorMsg(null);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleReferenceUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const result = event.target.result as string;
          setCustomDesignImage(result);
          
          // Create a temporary "Custom" design object
          const customDesign: NailDesign = {
            id: 'custom-upload',
            name: 'My Design',
            description: 'Custom uploaded style',
            prompt: 'match the style of the reference image',
            colorHex: '#ffffff',
            texture: result // Use image as texture
          };
          setSelectedDesign(customDesign);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTryOn = async () => {
    if (!originalImage) return;

    setLoadingState('generating');
    setErrorMsg(null);
    try {
      // Determine if we are using a custom reference image or a preset text prompt
      const isCustom = selectedDesign.id === 'custom-upload';
      const referenceImage = isCustom ? customDesignImage : null;

      // Call Gemini API with Design AND Shape
      const resultBase64 = await generateNailTryOn(
        originalImage, 
        selectedDesign.prompt,
        selectedShape.prompt,
        referenceImage
      );
      setGeneratedImage(`data:image/png;base64,${resultBase64}`);
    } catch (err) {
      setErrorMsg("Failed to generate nail design. Please try a different photo or design.");
      console.error(err);
    } finally {
      setLoadingState('idle');
    }
  };

  // --- Scroll Handlers ---
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDown(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
    isDraggingRef.current = false;
  };

  const handleMouseLeave = () => {
    setIsDown(false);
  };

  const handleMouseUp = () => {
    setIsDown(false);
    // Reset dragging flag after a short delay to allow click handlers to fire correctly
    setTimeout(() => {
        isDraggingRef.current = false;
    }, 0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Speed multiplier
    
    // Consider it a drag if moved more than 5 pixels
    if (Math.abs(walk) > 5) {
        isDraggingRef.current = true;
    }
    
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-rose-50/30">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-rose-100">
        <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-rose-200">
              <SparklesIcon />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent">
              NailStudio AI
            </h1>
          </div>
          {originalImage && (
            <button 
              onClick={() => {
                setOriginalImage(null);
                setGeneratedImage(null);
                setCustomDesignImage(null);
                setSelectedDesign(NAIL_DESIGNS[0]);
              }}
              className="text-sm font-medium text-slate-500 hover:text-rose-600 transition-colors"
            >
              Reset
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 w-full max-w-md mx-auto flex flex-col relative">
        
        {/* Main Display Area - Takes up available space */}
        <div className="flex-1 flex flex-col relative bg-stone-900 overflow-hidden min-h-[400px]">
          
          {!originalImage ? (
            // Upload State
            <div className="flex-1 flex flex-col items-center justify-center bg-rose-50/50 p-8 text-center gap-6">
              <div 
                 onClick={() => fileInputRef.current?.click()}
                 className="w-48 h-48 bg-white rounded-full flex flex-col items-center justify-center shadow-xl shadow-rose-100 cursor-pointer hover:scale-105 transition-transform border-4 border-white"
              >
                <CameraIcon />
                <span className="font-semibold text-rose-500">Upload Photo</span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-stone-800">Virtual Nail Try-On</h2>
                <p className="text-stone-500 mt-2 max-w-xs mx-auto">Take a photo of your hand to instantly try on trending styles.</p>
              </div>
              <input 
                ref={fileInputRef}
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handleFileUpload}
              />
            </div>
          ) : (
            // Viewer State
            <div className="absolute inset-0 flex items-center justify-center bg-stone-900">
              
              {loadingState === 'generating' && (
                <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm text-white">
                  <div className="w-16 h-16 border-4 border-rose-500 border-t-transparent rounded-full animate-spin mb-6"></div>
                  <p className="font-medium text-lg animate-pulse">Designing {selectedShape.name} Nails...</p>
                  <p className="text-sm text-white/60 mt-2">Applying {selectedDesign.name}</p>
                </div>
              )}

              {generatedImage ? (
                <div className="w-full h-full relative">
                   <ComparisonSlider original={originalImage} generated={generatedImage} />
                </div>
              ) : (
                <img 
                  src={originalImage} 
                  alt="Original Hand" 
                  className="w-full h-full object-contain"
                />
              )}

              {/* Error Toast */}
              {errorMsg && (
                <div className="absolute top-4 left-4 right-4 bg-red-500/90 text-white text-sm px-4 py-3 rounded-lg shadow-lg text-center backdrop-blur z-50">
                  {errorMsg}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Controls Section (Only visible if image uploaded) */}
        {originalImage && (
          <div className="bg-white rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.1)] border-t border-rose-100 z-30 relative shrink-0">
            <div className="p-4 pb-8 space-y-4">
              
              {/* Shape Selector */}
              <div>
                 <div className="flex items-center justify-between px-1 mb-2">
                    <h3 className="font-bold text-stone-800 text-sm uppercase tracking-wider text-rose-400">1. Shape</h3>
                 </div>
                 <div className="flex justify-between gap-2">
                    {NAIL_SHAPES.map((shape) => (
                      <button
                        key={shape.id}
                        onClick={() => setSelectedShape(shape)}
                        className={`flex-1 flex flex-col items-center gap-1 p-2 rounded-xl transition-all border ${
                          selectedShape.id === shape.id 
                            ? 'bg-rose-50 border-rose-200 text-rose-600 shadow-sm' 
                            : 'border-transparent text-stone-400 hover:bg-stone-50'
                        }`}
                      >
                         <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                            <path d={shape.path} />
                         </svg>
                         <span className="text-[10px] font-medium">{shape.name}</span>
                      </button>
                    ))}
                 </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-stone-100"></div>

              {/* Design Selector */}
              <div>
                <div className="flex items-center gap-2 mb-3 px-1">
                  <PinterestLogo />
                  <h3 className="font-bold text-stone-800 text-sm uppercase tracking-wider">Pinterest Trending</h3>
                  <span className="text-[10px] font-bold text-white bg-red-600 px-1.5 py-0.5 rounded-full animate-pulse">LIVE</span>
                </div>
                
                <div 
                  ref={scrollContainerRef}
                  className="flex overflow-x-auto gap-3 pb-2 hide-scrollbar snap-x snap-proximity px-1 cursor-grab active:cursor-grabbing select-none"
                  onMouseDown={handleMouseDown}
                  onMouseLeave={handleMouseLeave}
                  onMouseUp={handleMouseUp}
                  onMouseMove={handleMouseMove}
                >
                  
                  {/* Upload Reference Button */}
                  <button
                     onClick={(e) => {
                        if (isDraggingRef.current) {
                           e.preventDefault();
                           e.stopPropagation();
                           return;
                        }
                        referenceInputRef.current?.click();
                     }}
                     className={`group flex-shrink-0 flex flex-col items-center gap-2 transition-all snap-start select-none ${
                        selectedDesign.id === 'custom-upload' ? 'opacity-100 scale-105' : 'opacity-70 hover:opacity-100'
                     }`}
                  >
                     <div 
                        className={`w-12 h-16 rounded-t-[50px] rounded-b-[10px] shadow-md transition-all border-2 border-dashed relative overflow-hidden flex items-center justify-center bg-stone-50
                          ${selectedDesign.id === 'custom-upload' 
                             ? 'border-rose-500 ring-2 ring-rose-200 ring-offset-2' 
                             : 'border-stone-300 hover:border-rose-300'
                          }
                        `}
                        style={customDesignImage ? {
                           backgroundImage: `url(${customDesignImage})`,
                           backgroundSize: 'cover',
                           backgroundPosition: 'center',
                           borderStyle: 'solid'
                        } : {}}
                     >
                        {!customDesignImage && <UploadIcon />}
                     </div>
                     <span className={`text-[11px] font-medium whitespace-nowrap px-1 py-0.5 rounded max-w-[80px] overflow-hidden text-ellipsis ${
                        selectedDesign.id === 'custom-upload' ? 'text-rose-600 bg-rose-50' : 'text-stone-500'
                     }`}>
                        {customDesignImage ? 'My Design' : 'Upload Style'}
                     </span>
                     <input 
                        ref={referenceInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleReferenceUpload}
                     />
                  </button>

                  {/* Preset Designs */}
                  {NAIL_DESIGNS.map((design) => (
                    <button
                      key={design.id}
                      onClick={(e) => {
                        if (isDraggingRef.current) {
                           e.preventDefault();
                           e.stopPropagation();
                           return;
                        }
                        setSelectedDesign(design);
                      }}
                      className={`group flex-shrink-0 flex flex-col items-center gap-2 transition-all snap-start select-none ${
                        selectedDesign.id === design.id ? 'opacity-100 scale-105' : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      {/* Realistic Nail Swatch */}
                      <div 
                        className={`w-12 h-16 rounded-t-[50px] rounded-b-[10px] shadow-md transition-all border-2 relative overflow-hidden
                          ${selectedDesign.id === design.id 
                            ? 'border-rose-500 ring-2 ring-rose-200 ring-offset-2' 
                            : 'border-stone-200 hover:border-rose-300'
                          }
                        `}
                        style={{ 
                          background: design.texture || design.colorHex,
                          backgroundSize: '100% 100%'
                        }}
                      >
                        {/* Highlight gloss effect */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none"></div>
                        <div className="absolute top-2 right-2 w-3 h-5 bg-white/40 rounded-full blur-[3px] transform -rotate-12"></div>
                      </div>
                      
                      <span className={`text-[11px] font-medium whitespace-nowrap px-1 py-0.5 rounded max-w-[80px] overflow-hidden text-ellipsis ${
                        selectedDesign.id === design.id ? 'text-rose-600 bg-rose-50' : 'text-stone-500'
                      }`}>
                        {design.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handleTryOn}
                disabled={loadingState === 'generating'}
                className="w-full bg-gradient-to-r from-rose-500 to-rose-600 text-white font-bold py-3.5 rounded-2xl shadow-lg shadow-rose-200 hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg"
              >
                {!generatedImage ? (
                  <>
                    <SparklesIcon /> Generate Look
                  </>
                ) : (
                  "Try Another Look"
                )}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}