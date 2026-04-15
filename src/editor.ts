export type ToolType = 'pen' | 'eraser';

export class PixelEditor {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private gridResolution: number;
  private displaySize: number;
  private isDrawing: boolean = false;
  
  public currentColor: string = '#ffffff';
  public currentTool: ToolType = 'pen';

  constructor(canvasId: string, gridResolution: number = 16, displaySize: number = 512) {
    this.canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    this.ctx = this.canvas.getContext('2d', { willReadFrequently: true })!;
    this.gridResolution = gridResolution;
    this.displaySize = displaySize;

    this.initCanvas();
    this.bindEvents();
  }

  private initCanvas() {
    // Internal resolution is exactly the grid size (e.g. 16x16)
    this.canvas.width = this.gridResolution;
    this.canvas.height = this.gridResolution;
    
    // CSS size is the scaled up display size
    this.canvas.style.width = `${this.displaySize}px`;
    this.canvas.style.height = `${this.displaySize}px`;
    
    this.clear();
  }

  public clear() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  private bindEvents() {
    this.canvas.addEventListener('mousedown', this.handlePointerDown.bind(this));
    this.canvas.addEventListener('mousemove', this.handlePointerMove.bind(this));
    window.addEventListener('mouseup', this.handlePointerUp.bind(this));
    
    // Add touch support
    this.canvas.addEventListener('touchstart', this.handlePointerDown.bind(this), { passive: false });
    this.canvas.addEventListener('touchmove', this.handlePointerMove.bind(this), { passive: false });
    window.addEventListener('touchend', this.handlePointerUp.bind(this));
  }

  private getCoordinates(e: MouseEvent | TouchEvent): { x: number, y: number } | null {
    const rect = this.canvas.getBoundingClientRect();
    let clientX, clientY;

    if (window.TouchEvent && e instanceof TouchEvent) {
      if (e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else if (e.changedTouches.length > 0) {
        clientX = e.changedTouches[0].clientX;
        clientY = e.changedTouches[0].clientY;
      } else {
        return null;
      }
    } else {
      clientX = (e as MouseEvent).clientX;
      clientY = (e as MouseEvent).clientY;
    }

    const scaleX = this.canvas.width / rect.width;
    const scaleY = this.canvas.height / rect.height;

    // Translate pointer position to grid coordinates
    const x = Math.floor((clientX - rect.left) * scaleX);
    const y = Math.floor((clientY - rect.top) * scaleY);

    return { x, y };
  }

  private handlePointerDown(e: MouseEvent | TouchEvent) {
    if (e.cancelable) e.preventDefault(); // prevent scrolling on touch
    this.isDrawing = true;
    this.draw(e);
  }

  private handlePointerMove(e: MouseEvent | TouchEvent) {
    if (this.isDrawing) {
      if (e.cancelable) e.preventDefault();
      this.draw(e);
    }
  }

  private handlePointerUp() {
    this.isDrawing = false;
  }

  private draw(e: MouseEvent | TouchEvent) {
    const coords = this.getCoordinates(e);
    if (!coords) return;
    
    const { x, y } = coords;

    // Check bounds to ensure drawing stays within the canvas
    if (x < 0 || x >= this.gridResolution || y < 0 || y >= this.gridResolution) {
      return;
    }

    if (this.currentTool === 'pen') {
      this.ctx.fillStyle = this.currentColor;
      this.ctx.fillRect(x, y, 1, 1);
    } else if (this.currentTool === 'eraser') {
      this.ctx.clearRect(x, y, 1, 1);
    }
  }

  public getCanvas() {
    return this.canvas;
  }
}
