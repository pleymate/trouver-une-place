#!/usr/bin/env node

/**
 * Download script for Paris Open Data GeoJSON files
 * This script downloads the parking data files during the build process
 * so we don't need to commit large files to GitHub
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

// Paris Open Data API URLs
// These are the direct download URLs for the GeoJSON files
const DATA_URLS = {
  'stationnement-voie-publique-emplacements.geojson': 
    'https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/stationnement-voie-publique-emplacements/exports/geojson?lang=fr&timezone=Europe%2FParis',
  'stationnement-en-ouvrage.geojson': 
    'https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/stationnement-en-ouvrage/exports/geojson?lang=fr&timezone=Europe%2FParis'
};

const PUBLIC_DATA_DIR = path.join(process.cwd(), 'public', 'data');

/**
 * Downloads a file from a URL and saves it to disk
 */
function downloadFile(url, filepath) {
  return new Promise((resolve, reject) => {
    console.log(`Downloading ${path.basename(filepath)}...`);
    
    const file = fs.createWriteStream(filepath);
    
    https.get(url, (response) => {
      // Handle redirects
      if (response.statusCode === 301 || response.statusCode === 302) {
        return downloadFile(response.headers.location, filepath)
          .then(resolve)
          .catch(reject);
      }
      
      if (response.statusCode !== 200) {
        file.close();
        fs.unlinkSync(filepath);
        reject(new Error(`Failed to download: ${response.statusCode} ${response.statusMessage}`));
        return;
      }
      
      response.pipe(file);
      
      file.on('finish', () => {
        file.close();
        const stats = fs.statSync(filepath);
        console.log(`✓ Downloaded ${path.basename(filepath)} (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);
        resolve();
      });
    }).on('error', (err) => {
      file.close();
      if (fs.existsSync(filepath)) {
        fs.unlinkSync(filepath);
      }
      reject(err);
    });
  });
}

/**
 * Main function to download all data files
 */
async function main() {
  // Create public/data directory if it doesn't exist
  if (!fs.existsSync(PUBLIC_DATA_DIR)) {
    fs.mkdirSync(PUBLIC_DATA_DIR, { recursive: true });
    console.log('Created public/data directory');
  }

  // Download all files
  const downloads = Object.entries(DATA_URLS).map(([filename, url]) => {
    const filepath = path.join(PUBLIC_DATA_DIR, filename);
    return downloadFile(url, filepath).catch((error) => {
      console.error(`Error downloading ${filename}:`, error.message);
      process.exit(1);
    });
  });

  await Promise.all(downloads);
  console.log('✓ All data files downloaded successfully');
}

// Run the script
main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});

