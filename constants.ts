import { NailDesign, NailShape } from './types';

// Shapes inspired by popular salon requests
export const NAIL_SHAPES: NailShape[] = [
  {
    id: 'almond',
    name: 'Almond',
    description: 'Elegant tapered tip',
    prompt: 'almond shaped nails, rounded tapered tip',
    path: 'M12 2C12 2 5 12 5 19C5 21.7614 7.23858 24 10 24H14C16.7614 24 19 21.7614 19 19C19 12 12 2 12 2Z' 
  },
  {
    id: 'coffin',
    name: 'Coffin',
    description: 'Long with flat tip',
    prompt: 'coffin shaped nails, ballerina shape, long tapered sides with flat squared tip',
    path: 'M8 2H16L19 19C19 21.7614 16.7614 24 14 24H10C7.23858 24 5 21.7614 5 19L8 2Z'
  },
  {
    id: 'stiletto',
    name: 'Stiletto',
    description: 'Sharp pointed tip',
    prompt: 'stiletto shaped nails, very sharp pointed tip, fierce look',
    path: 'M12 1C12 1 4 14 4 19C4 21.7614 7.23858 24 10 24H14C16.7614 24 20 21.7614 20 19C20 14 12 1 12 1Z'
  },
  {
    id: 'square',
    name: 'Square',
    description: 'Straight flat tip',
    prompt: 'square shaped nails, sharp straight corners, flat tip',
    path: 'M6 2H18V19C18 21.7614 15.7614 24 13 24H11C8.23858 24 6 21.7614 6 19V2Z'
  },
  {
    id: 'oval',
    name: 'Oval',
    description: 'Natural rounded',
    prompt: 'oval shaped nails, natural rounded tip, soft look',
    path: 'M6 19C6 11 12 2 12 2C12 2 18 11 18 19C18 21.7614 15.7614 24 13 24H11C8.23858 24 6 21.7614 6 19Z'
  }
];

// Designs inspired by current Pinterest Trends
export const NAIL_DESIGNS: NailDesign[] = [
  {
    id: 'soap-nails',
    name: 'Soap Nails',
    description: 'Ultra-clean sheer pink',
    prompt: 'soap nails trend, ultra clean sheer milky pink nail polish, freshly scrubbed look, super glossy, minimal',
    colorHex: '#FCE4EC',
    texture: 'linear-gradient(135deg, #fff0f5 0%, #f8bbd0 100%)'
  },
  {
    id: 'coquette-bows',
    name: 'Coquette Bows',
    description: 'Pink with 3D ribbons',
    prompt: 'coquette aesthetic nails, soft pink base with tiny white 3D ribbon bows and pearls, cute and dainty',
    colorHex: '#FFCDD2',
    texture: 'radial-gradient(circle at 50% 30%, #ffffff 5%, transparent 10%), linear-gradient(135deg, #ffcdd2 0%, #ef9a9a 100%)'
  },
  {
    id: 'tortoise-shell',
    name: 'Tortoise Shell',
    description: 'Old money amber',
    prompt: 'tortoise shell nail art, semi-transparent amber with dark brown abstract floating spots, glossy jelly finish',
    colorHex: '#795548',
    texture: 'radial-gradient(circle at 30% 30%, #3e2723 15%, transparent 16%), radial-gradient(circle at 70% 70%, #4e342e 10%, transparent 11%), linear-gradient(45deg, #d7ccc8 0%, #8d6e63 100%)'
  },
  {
    id: 'glazed-donut',
    name: 'Glazed Donut',
    description: 'Hailey B. chrome',
    prompt: 'glazed donut nails, pearlescent sheer white chrome powder, soft iridescence, glossy, hailey bieber style',
    colorHex: '#F5F5F5',
    texture: 'linear-gradient(135deg, #ffffff 30%, #e0f7fa 50%, #ffffff 70%)'
  },
  {
    id: 'cherry-mocha',
    name: 'Cherry Mocha',
    description: 'Deep brownish red',
    prompt: 'cherry mocha nails, deep dark brownish red polish, vampy aesthetic, high gloss',
    colorHex: '#4E342E',
    texture: 'linear-gradient(135deg, #5d4037 0%, #3e2723 100%)'
  },
  {
    id: 'cyber-sigilism',
    name: 'Cyber Sigilism',
    description: 'Silver tribal lines',
    prompt: 'cyber sigilism nail art, nude base with intricate thin silver chrome tribal lines, y2k futuristic',
    colorHex: '#E0E0E0',
    texture: 'repeating-linear-gradient(45deg, #eeeeee 0px, #eeeeee 10px, #bdbdbd 11px)'
  },
  {
    id: 'aura-blush',
    name: 'Aura Blush',
    description: 'Gradient center',
    prompt: 'aura nails, gradient center blush effect, pink center fading to white edges, airbrushed look',
    colorHex: '#F8BBD0',
    texture: 'radial-gradient(circle, #f48fb1 0%, #fce4ec 70%)'
  },
  {
    id: 'blueberry-milk',
    name: 'Blueberry Milk',
    description: 'Creamy pale blue',
    prompt: 'blueberry milk nails, creamy pale pastel blue nail polish, opaque and glossy',
    colorHex: '#BBDEFB',
    texture: 'linear-gradient(135deg, #e3f2fd 0%, #90caf9 100%)'
  },
  {
    id: 'chrome-hearts',
    name: 'Gothic Chrome',
    description: 'Black with silver cross',
    prompt: 'black nails with silver chrome 3D cross charms, gothic luxury style, edgy',
    colorHex: '#212121',
    texture: 'linear-gradient(135deg, #212121 0%, #000000 100%)'
  },
  {
    id: 'classic-red',
    name: 'Classic Red',
    description: 'Timeless glossy red',
    prompt: 'classic red nail polish, perfectly manicured, high shine glossy finish',
    colorHex: '#D32F2F',
    texture: 'linear-gradient(135deg, #ff5252 0%, #b71c1c 100%)'
  }
];