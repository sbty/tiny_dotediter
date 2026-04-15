import './style.css';
import { PixelEditor, type ToolType } from './editor';
import { exportCanvasToPng } from './utils';

// Vibrant, modern default palette colors
const PALETTE_COLORS = [
  '#ffffff', '#000000', '#5865F2', '#ed4245',
  '#fee75c', '#57F287', '#EB459E', '#F47B67',
  '#2ECC71', '#3498DB', '#9B59B6', '#E67E22',
  '#1ABC9C', '#34495E', '#95A5A6', '#D35400'
];

document.addEventListener('DOMContentLoaded', () => {
  // Initialize editor with 16x16 grid and 512px display size
  const editor = new PixelEditor('pixel-canvas', 16, 512);

  // DOM Elements
  const toolPen = document.getElementById('tool-pen')!;
  const toolEraser = document.getElementById('tool-eraser')!;
  const clearBtn = document.getElementById('clear-btn')!;
  const exportBtn = document.getElementById('export-btn')!;
  const nativeColor = document.getElementById('native-color') as HTMLInputElement;
  const paletteContainer = document.getElementById('palette')!;

  // Tool Switching
  const setTool = (tool: ToolType) => {
    editor.currentTool = tool;
    toolPen.classList.toggle('active', tool === 'pen');
    toolEraser.classList.toggle('active', tool === 'eraser');
  };

  toolPen.addEventListener('click', () => setTool('pen'));
  toolEraser.addEventListener('click', () => setTool('eraser'));

  // Color Handling
  const setColor = (color: string) => {
    editor.currentColor = color;
    nativeColor.value = color;
    setTool('pen'); // Auto switch to pen when a color is picked
    
    // Update active state in palette UI
    document.querySelectorAll('.swatch').forEach(swatch => {
      const el = swatch as HTMLElement;
      if (el.dataset.color?.toLowerCase() === color.toLowerCase()) {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    });
  };

  nativeColor.addEventListener('input', (e) => {
    const color = (e.target as HTMLInputElement).value;
    setColor(color);
  });

  // Build the color palette UI
  PALETTE_COLORS.forEach((color, index) => {
    const swatch = document.createElement('div');
    swatch.classList.add('swatch');
    swatch.style.backgroundColor = color;
    swatch.dataset.color = color;
    
    if (index === 0) swatch.classList.add('active'); // First color active initially
    
    swatch.addEventListener('click', () => {
      setColor(color);
    });
    
    paletteContainer.appendChild(swatch);
  });

  // Clear Canvas Action
  clearBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear the canvas?')) {
      editor.clear();
    }
  });

  // Export to PNG Action
  exportBtn.addEventListener('click', () => {
    // 16x16 canvas scaled up by 32x results in a 512x512 image
    exportCanvasToPng(editor.getCanvas(), 32, 'pixel-art.png');
  });
});
