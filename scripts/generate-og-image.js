/**
 * Script to generate Open Graph image (og-image.png)
 * This image appears when your site is shared on social media platforms
 * 
 * Requirements: Install sharp first: npm install --save-dev sharp
 * Run: node scripts/generate-og-image.js
 */

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const width = 1200;
const height = 630;
const padding = 60;

// Colors matching your site theme
const bgColor = '#000000'; // Dark background
const textColor = '#FFFFFF'; // White text
const accentColor = '#3B82F6'; // Blue accent

async function generateOGImage() {
  try {
    // Create SVG content for the OG image
    const svgContent = `
      <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <!-- Background -->
        <rect width="${width}" height="${height}" fill="${bgColor}"/>
        
        <!-- Decorative gradient overlay -->
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${accentColor};stop-opacity:0.1" />
            <stop offset="100%" style="stop-color:${accentColor};stop-opacity:0.05" />
          </linearGradient>
        </defs>
        <rect width="${width}" height="${height}" fill="url(#gradient)"/>
        
        <!-- Main title -->
        <text x="${width / 2}" y="${padding + 80}" 
              font-family="Arial, sans-serif" 
              font-size="72" 
              font-weight="bold" 
              fill="${textColor}" 
              text-anchor="middle">
          Trouver une place
        </text>
        
        <!-- Subtitle -->
        <text x="${width / 2}" y="${padding + 160}" 
              font-family="Arial, sans-serif" 
              font-size="36" 
              fill="${textColor}" 
              text-anchor="middle" 
              opacity="0.9">
          Guide et carte de stationnement
        </text>
        
        <!-- Description -->
        <text x="${width / 2}" y="${padding + 240}" 
              font-family="Arial, sans-serif" 
              font-size="28" 
              fill="${textColor}" 
              text-anchor="middle" 
              opacity="0.8">
          Chercher une place de parking à Paris
        </text>
        
        <!-- Features list -->
        <text x="${width / 2}" y="${padding + 340}" 
              font-family="Arial, sans-serif" 
              font-size="24" 
              fill="${textColor}" 
              text-anchor="middle" 
              opacity="0.7">
          Gratuit • Payant • Électrique • Handicap • Livraison
        </text>
        
        <!-- Bottom text -->
        <text x="${width / 2}" y="${height - padding - 20}" 
              font-family="Arial, sans-serif" 
              font-size="20" 
              fill="${textColor}" 
              text-anchor="middle" 
              opacity="0.6">
          trouveruneplace.com
        </text>
        
        <!-- Decorative parking icon representation (simplified) -->
        <circle cx="${width - padding - 100}" cy="${padding + 100}" r="40" fill="none" stroke="${accentColor}" stroke-width="3" opacity="0.5"/>
        <text x="${width - padding - 100}" y="${padding + 110}" 
              font-family="Arial, sans-serif" 
              font-size="48" 
              fill="${accentColor}" 
              text-anchor="middle" 
              opacity="0.5">P</text>
      </svg>
    `;

    // Convert SVG to PNG
    const outputPath = path.join(__dirname, '..', 'public', 'og-image.png');
    
    await sharp(Buffer.from(svgContent))
      .png()
      .toFile(outputPath);

    console.log('✅ Open Graph image generated successfully!');
    console.log(`📁 Saved to: ${outputPath}`);
    console.log(`📐 Dimensions: ${width}x${height}px`);
  } catch (error) {
    console.error('❌ Error generating OG image:', error.message);
    console.error('\n💡 Make sure you have installed sharp:');
    console.error('   npm install --save-dev sharp');
    process.exit(1);
  }
}

generateOGImage();

