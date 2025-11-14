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

const DATA_DIR = path.join(process.cwd(), 'data');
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
  // Create data directory if it doesn't exist (for local development)
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  // Create public/data directory if it doesn't exist (for Edge Runtime)
  if (!fs.existsSync(PUBLIC_DATA_DIR)) {
    fs.mkdirSync(PUBLIC_DATA_DIR, { recursive: true });
  }

  // Download all files to both locations
  const downloads = Object.entries(DATA_URLS).map(async ([filename, url]) => {
    // Download to data/ folder first
    const dataFilepath = path.join(DATA_DIR, filename);
    await downloadFile(url, dataFilepath).catch((error) => {
      console.error(`Error downloading ${filename}:`, error.message);
      process.exit(1);
    });

    // Copy to public/data/ folder for Edge Runtime
    const publicFilepath = path.join(PUBLIC_DATA_DIR, filename);
    fs.copyFileSync(dataFilepath, publicFilepath);
    console.log(`✓ Copied ${filename} to public/data/`);
  });

  await Promise.all(downloads);
  console.log('✓ All data files downloaded successfully');
}

// Run the script
main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});

