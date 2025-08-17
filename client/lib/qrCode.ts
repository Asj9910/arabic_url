// QR Code Generation Utility
// Using a simple QR code generation approach compatible with web browsers

export interface QRCodeOptions {
  size: number;
  margin: number;
  color: {
    dark: string;
    light: string;
  };
}

const defaultOptions: QRCodeOptions = {
  size: 256,
  margin: 4,
  color: {
    dark: '#000000',
    light: '#FFFFFF'
  }
};

/**
 * Generate QR code as SVG string
 * This is a simplified implementation for demo purposes
 * In production, you would use a proper QR code library
 */
export function generateQRCodeSVG(url: string, options: Partial<QRCodeOptions> = {}): string {
  const opts = { ...defaultOptions, ...options };
  
  // This is a placeholder SVG pattern
  // In production, use a library like 'qrcode' or 'qrcode-generator'
  const svg = `
    <svg width="${opts.size}" height="${opts.size}" viewBox="0 0 ${opts.size} ${opts.size}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${opts.size}" height="${opts.size}" fill="${opts.color.light}"/>
      
      <!-- QR Code pattern simulation -->
      <g fill="${opts.color.dark}">
        <!-- Corner markers -->
        <rect x="0" y="0" width="70" height="70"/>
        <rect x="10" y="10" width="50" height="50" fill="${opts.color.light}"/>
        <rect x="20" y="20" width="30" height="30"/>
        
        <rect x="${opts.size - 70}" y="0" width="70" height="70"/>
        <rect x="${opts.size - 60}" y="10" width="50" height="50" fill="${opts.color.light}"/>
        <rect x="${opts.size - 50}" y="20" width="30" height="30"/>
        
        <rect x="0" y="${opts.size - 70}" width="70" height="70"/>
        <rect x="10" y="${opts.size - 60}" width="50" height="50" fill="${opts.color.light}"/>
        <rect x="20" y="${opts.size - 50}" width="30" height="30"/>
        
        <!-- Data pattern simulation -->
        ${generateDataPattern(opts.size, url)}
      </g>
      
      <!-- URL text overlay (optional) -->
      <text x="${opts.size / 2}" y="${opts.size - 10}" text-anchor="middle" font-family="Arial" font-size="10" fill="${opts.color.dark}" opacity="0.7">
        ${url.length > 30 ? url.substring(0, 27) + '...' : url}
      </text>
    </svg>
  `;
  
  return svg.trim();
}

function generateDataPattern(size: number, url: string): string {
  let pattern = '';
  const moduleSize = 8;
  const modules = Math.floor(size / moduleSize);
  
  // Simple pattern based on URL hash
  const hash = simpleHash(url);
  
  for (let y = 10; y < modules - 10; y++) {
    for (let x = 10; x < modules - 10; x++) {
      // Skip corner areas
      if ((x < 9 && y < 9) || (x > modules - 10 && y < 9) || (x < 9 && y > modules - 10)) {
        continue;
      }
      
      // Generate pseudo-random pattern based on hash and position
      if ((hash + x * y) % 3 === 0) {
        pattern += `<rect x="${x * moduleSize}" y="${y * moduleSize}" width="${moduleSize}" height="${moduleSize}"/>`;
      }
    }
  }
  
  return pattern;
}

function simpleHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash);
}

/**
 * Generate QR code as data URL (base64 PNG)
 */
export function generateQRCodeDataURL(url: string, options: Partial<QRCodeOptions> = {}): string {
  const svg = generateQRCodeSVG(url, options);
  
  // Convert SVG to data URL
  const svgBlob = new Blob([svg], { type: 'image/svg+xml' });
  const svgDataURL = URL.createObjectURL(svgBlob);
  
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

/**
 * Download QR code as PNG file
 */
export function downloadQRCode(url: string, filename: string = 'qrcode.png', options: Partial<QRCodeOptions> = {}): void {
  const svg = generateQRCodeSVG(url, options);
  
  // Create canvas to convert SVG to PNG
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const img = new Image();
  
  const opts = { ...defaultOptions, ...options };
  canvas.width = opts.size;
  canvas.height = opts.size;
  
  img.onload = function() {
    if (ctx) {
      ctx.drawImage(img, 0, 0);
      
      // Download as PNG
      canvas.toBlob((blob) => {
        if (blob) {
          const downloadUrl = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.download = filename;
          link.href = downloadUrl;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(downloadUrl);
        }
      }, 'image/png');
    }
  };
  
  img.src = `data:image/svg+xml;base64,${btoa(svg)}`;
}

/**
 * Get QR code statistics
 */
export function getQRCodeStats(url: string): {
  url: string;
  length: number;
  estimatedSize: string;
  recommended: boolean;
} {
  return {
    url,
    length: url.length,
    estimatedSize: url.length < 100 ? 'صغير' : url.length < 300 ? 'متوسط' : 'كبير',
    recommended: url.length < 200 // QR codes work better with shorter URLs
  };
}
