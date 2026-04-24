/**
 * WaveformVisualizer — Canvas-based real-time audio waveform
 */
export class WaveformVisualizer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.analyser = null;
    this.dataArray = null;
    this.animationId = null;
    this.isActive = false;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width - 48;
    this.canvas.height = 120;
    if (!this.isActive) this.drawIdle();
  }

  async connectMicrophone(stream) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const source = audioContext.createMediaStreamSource(stream);
    this.analyser = audioContext.createAnalyser();
    this.analyser.fftSize = 256;
    source.connect(this.analyser);
    this.dataArray = new Uint8Array(this.analyser.frequencyBinCount);
    this.isActive = true;
    this.draw();
  }

  draw() {
    if (!this.isActive) return;
    this.animationId = requestAnimationFrame(() => this.draw());
    this.analyser.getByteFrequencyData(this.dataArray);

    const { width, height } = this.canvas;
    this.ctx.clearRect(0, 0, width, height);

    const barCount = 64;
    const barWidth = (width / barCount) - 2;
    const step = Math.floor(this.dataArray.length / barCount);

    for (let i = 0; i < barCount; i++) {
      const value = this.dataArray[i * step] / 255;
      const barHeight = Math.max(3, value * height * 0.85);
      const x = i * (barWidth + 2);
      const y = (height - barHeight) / 2;

      const gradient = this.ctx.createLinearGradient(x, y, x, y + barHeight);
      gradient.addColorStop(0, `rgba(129, 140, 248, ${0.4 + value * 0.6})`);
      gradient.addColorStop(1, `rgba(192, 132, 252, ${0.4 + value * 0.6})`);

      this.ctx.fillStyle = gradient;
      this.ctx.beginPath();
      this.ctx.roundRect(x, y, barWidth, barHeight, 2);
      this.ctx.fill();
    }
  }

  drawIdle() {
    const { width, height } = this.canvas;
    this.ctx.clearRect(0, 0, width, height);

    const barCount = 64;
    const barWidth = (width / barCount) - 2;

    for (let i = 0; i < barCount; i++) {
      const barHeight = 3 + Math.sin(i * 0.3) * 2;
      const x = i * (barWidth + 2);
      const y = (height - barHeight) / 2;

      this.ctx.fillStyle = 'rgba(129, 140, 248, 0.15)';
      this.ctx.beginPath();
      this.ctx.roundRect(x, y, barWidth, barHeight, 2);
      this.ctx.fill();
    }
  }

  stop() {
    this.isActive = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    this.drawIdle();
  }

  destroy() {
    this.stop();
    window.removeEventListener('resize', () => this.resize());
  }
}
