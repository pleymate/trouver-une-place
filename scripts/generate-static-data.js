#!/usr/bin/env node

/**
 * Build-time script to generate simplified static JSON files from lib/data.
 * This script processes the JSON files and creates optimized versions in public/data
 * that can be served as static assets, avoiding Edge Runtime import issues.
 * 
 * This is more efficient than API routes and works reliably on Cloudflare Pages.
 */

const fs = require('fs');
const path = require('path');

const LIB_DATA_DIR = path.join(__dirname, '..', 'lib', 'data');
const PUBLIC_DATA_DIR = path.join(__dirname, '..', 'public', 'data');

/**
 * Simplifies parking data to match the API route logic
 */
function simplifyParkingData(data) {
  if (!data || !data.features) {
    return { type: "FeatureCollection", features: [] };
  }

  const simplifiedFeatures = data.features
    .filter((feature) => {
      // Only include Point geometries
      if (!feature.geometry || feature.geometry.type !== "Point") {
        return false;
      }
      const coords = feature.geometry.coordinates;
      if (!coords || coords.length < 2) {
        return false;
      }
      // Validate coordinates
      const [lon, lat] = coords;
      if (typeof lon !== "number" || typeof lat !== "number" || isNaN(lon) || isNaN(lat)) {
        return false;
      }
      return true;
    })
    .map((feature) => {
      const props = feature.properties || {};
      const coords = feature.geometry.coordinates;
      
      // Extract only essential properties (handle missing or null properties)
      const placal = typeof props.placal === "number" ? props.placal : undefined;
      const plarel = typeof props.plarel === "number" ? props.plarel : undefined;
      const regpri = typeof props.regpri === "string" ? props.regpri : "";
      
      // Calculate weight (parking count) - default to 1 if both are missing
      const weight = Math.max(placal || plarel || 1, 1);

      return {
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: coords,
        },
        properties: {
          weight,
          regpri,
        },
      };
    });

  return {
    type: "FeatureCollection",
    features: simplifiedFeatures,
  };
}

/**
 * Main function to process datasets
 */
function main() {
  console.log('Generating static data files for build...\n');

  // Ensure public/data directory exists
  if (!fs.existsSync(PUBLIC_DATA_DIR)) {
    fs.mkdirSync(PUBLIC_DATA_DIR, { recursive: true });
    console.log(`Created directory: ${PUBLIC_DATA_DIR}\n`);
  }

  // Process parking spots data
  const parkingSpotsPath = path.join(LIB_DATA_DIR, 'stationnement-voie-publique-emplacements.json');
  const parkingSpotsOutputPath = path.join(PUBLIC_DATA_DIR, 'parking-simplified.json');
  
  if (fs.existsSync(parkingSpotsPath)) {
    console.log('Processing parking spots data...');
    const originalSize = fs.statSync(parkingSpotsPath).size;
    const data = JSON.parse(fs.readFileSync(parkingSpotsPath, 'utf8'));
    const simplified = simplifyParkingData(data);
    
    // Write simplified data to public/data
    const simplifiedJson = JSON.stringify(simplified);
    fs.writeFileSync(parkingSpotsOutputPath, simplifiedJson, 'utf8');
    
    const newSize = fs.statSync(parkingSpotsOutputPath).size;
    const reduction = ((1 - newSize / originalSize) * 100).toFixed(2);
    console.log(`  Original size: ${(originalSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`  New size: ${(newSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`  Reduction: ${reduction}%`);
    console.log(`  Features: ${data.features.length} -> ${simplified.features.length}`);
    console.log(`  Saved to: ${parkingSpotsOutputPath}\n`);
  } else {
    console.error(`Error: ${parkingSpotsPath} not found`);
    process.exit(1);
  }

  // Process parking structures data (copy as-is, already simplified)
  const parkingStructuresPath = path.join(LIB_DATA_DIR, 'stationnement-en-ouvrage.json');
  const parkingStructuresOutputPath = path.join(PUBLIC_DATA_DIR, 'parking-structures.json');
  
  if (fs.existsSync(parkingStructuresPath)) {
    console.log('Processing parking structures data...');
    const originalSize = fs.statSync(parkingStructuresPath).size;
    const data = JSON.parse(fs.readFileSync(parkingStructuresPath, 'utf8'));
    
    // Copy parking structures data as-is (it's already in a good format)
    const structuresJson = JSON.stringify(data);
    fs.writeFileSync(parkingStructuresOutputPath, structuresJson, 'utf8');
    
    const newSize = fs.statSync(parkingStructuresOutputPath).size;
    console.log(`  Size: ${(newSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`  Features: ${data.features?.length || 0}`);
    console.log(`  Saved to: ${parkingStructuresOutputPath}\n`);
  } else {
    console.error(`Error: ${parkingStructuresPath} not found`);
    process.exit(1);
  }

  // Electric vehicle charging stations (optional layer, written by scripts/update-data.js)
  const chargingPath = path.join(LIB_DATA_DIR, 'bornes-recharge.json');
  if (fs.existsSync(chargingPath)) {
    console.log('Processing charging stations data...');
    const data = JSON.parse(fs.readFileSync(chargingPath, 'utf8'));
    const outPath = path.join(PUBLIC_DATA_DIR, 'charging-stations.json');
    fs.writeFileSync(outPath, JSON.stringify(data), 'utf8');
    console.log(`  Size: ${(fs.statSync(outPath).size / 1024).toFixed(0)} KB`);
    console.log(`  Features: ${data.features?.length || 0}`);
    console.log(`  Saved to: ${outPath}\n`);
  } else {
    console.warn(`Warning: ${chargingPath} not found, the charging stations layer will be empty\n`);
  }

  // Generate metadata file with build date
  const metadataPath = path.join(PUBLIC_DATA_DIR, 'metadata.json');
  // Use the date the Paris Open Data datasets were last updated (written by
  // scripts/update-data.js), falling back to the build date.
  const sourceMetadataPath = path.join(LIB_DATA_DIR, 'source-metadata.json');
  const sourceMetadata = fs.existsSync(sourceMetadataPath)
    ? JSON.parse(fs.readFileSync(sourceMetadataPath, 'utf8'))
    : {};
  const metadata = {
    date: sourceMetadata.date || new Date().toISOString().split('T')[0],
    buildDate: new Date().toISOString(),
  };
  fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2), 'utf8');
  console.log('Generated metadata.json');
  console.log(`  Dataset date: ${metadata.date}`);
  console.log(`  Saved to: ${metadataPath}\n`);

  console.log('Static data generation complete!');
  console.log('Files are ready to be served as static assets.\n');
}

// Run the script
main();

