export interface NailDesign {
  id: string;
  name: string;
  description: string;
  prompt: string;
  colorHex: string; // For the color swatch
  texture?: string; // Optional texture url or css gradient
}

export interface NailShape {
  id: string;
  name: string;
  description: string;
  prompt: string;
  path: string; // SVG Path for the icon
}

export interface GeneratedResult {
  imageUrl: string;
  designId: string;
}

export type LoadingState = 'idle' | 'uploading' | 'generating' | 'error';