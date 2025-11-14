#!/usr/bin/env node

/**
 * Script to simplify GeoJSON datasets by keeping only essential data.
 * 
 * For parking structures (stationnement-en-ouvrage.geojson):
 * - Keeps only Point geometries
 * - Properties: nom, nb_places, adress_geo_entrees, id
 * - Coordinates (lon, lat)
 * 
 * For parking spots (stationnement-voie-publique-emplacements.geojson):
 * - Keeps only Point geometries
 * - Properties: placal, plarel, regpri
 * - Coordinates (lon, lat)
 */

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const PUBLIC_DATA_DIR = path.join(__dirname, '..', 'public', 'data');

/**
 * Simplifies parking structures data
 */
function simplifyParkingStructures(data) {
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
      
      // Extract only essential properties
      const simplifiedProps = {
        nom: props.nom || null,
        nb_places: props.nb_places || null,
        adress_geo_entrees: props.adress_geo_entrees || null,
      };

      // Keep feature id if it exists
      const simplifiedFeature = {
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: coords,
        },
        properties: simplifiedProps,
      };

      if (feature.id !== undefined) {
        simplifiedFeature.id = feature.id;
      }

      return simplifiedFeature;
    });

  return {
    type: "FeatureCollection",
    features: simplifiedFeatures,
  };
}

/**
 * Simplifies parking spots data
 */
function simplifyParkingSpots(data) {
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
      
      // Extract only essential properties
      const placal = typeof props.placal === "number" ? props.placal : undefined;
      const plarel = typeof props.plarel === "number" ? props.plarel : undefined;
      const regpri = typeof props.regpri === "string" ? props.regpri : "";

      const simplifiedProps = {};
      if (placal !== undefined) simplifiedProps.placal = placal;
      if (plarel !== undefined) simplifiedProps.plarel = plarel;
      if (regpri) simplifiedProps.regpri = regpri;

      return {
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: coords,
        },
        properties: simplifiedProps,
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
  console.log('Starting dataset simplification...\n');

  // Ensure public/data directory exists
  if (!fs.existsSync(PUBLIC_DATA_DIR)) {
    fs.mkdirSync(PUBLIC_DATA_DIR, { recursive: true });
    console.log(`Created directory: ${PUBLIC_DATA_DIR}\n`);
  }

  // Process parking structures
  const structuresPath = path.join(DATA_DIR, 'stationnement-en-ouvrage.geojson');
  const structuresBackupPath = structuresPath + '.backup';
  const structuresPublicPath = path.join(PUBLIC_DATA_DIR, 'stationnement-en-ouvrage.geojson');
  
  if (fs.existsSync(structuresBackupPath)) {
    console.log('Processing parking structures from backup...');
    const originalSize = fs.statSync(structuresBackupPath).size;
    const data = JSON.parse(fs.readFileSync(structuresBackupPath, 'utf8'));
    const simplified = simplifyParkingStructures(data);
    
    // Write simplified data to public/data only
    const simplifiedJson = JSON.stringify(simplified);
    fs.writeFileSync(structuresPublicPath, simplifiedJson, 'utf8');
    
    const newSize = fs.statSync(structuresPublicPath).size;
    const reduction = ((1 - newSize / originalSize) * 100).toFixed(2);
    console.log(`  Original size: ${(originalSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`  New size: ${(newSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`  Reduction: ${reduction}%`);
    console.log(`  Features: ${data.features.length} -> ${simplified.features.length}`);
    console.log(`  Saved to: ${structuresPublicPath}\n`);
  } else if (fs.existsSync(structuresPath)) {
    console.log('Processing parking structures...');
    const originalSize = fs.statSync(structuresPath).size;
    
    // Create backup
    const backupPath = structuresPath + '.backup';
    if (!fs.existsSync(backupPath)) {
      fs.copyFileSync(structuresPath, backupPath);
      console.log(`  Backup created: ${path.basename(backupPath)}`);
    }
    
    const data = JSON.parse(fs.readFileSync(structuresPath, 'utf8'));
    const simplified = simplifyParkingStructures(data);
    
    // Write simplified data to public/data only
    const simplifiedJson = JSON.stringify(simplified);
    fs.writeFileSync(structuresPublicPath, simplifiedJson, 'utf8');
    
    const newSize = fs.statSync(structuresPublicPath).size;
    const reduction = ((1 - newSize / originalSize) * 100).toFixed(2);
    console.log(`  Original size: ${(originalSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`  New size: ${(newSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`  Reduction: ${reduction}%`);
    console.log(`  Features: ${data.features.length} -> ${simplified.features.length}`);
    console.log(`  Saved to: ${structuresPublicPath}\n`);
  } else {
    console.log('Warning: stationnement-en-ouvrage.geojson not found\n');
  }

  // Process parking spots
  const spotsPath = path.join(DATA_DIR, 'stationnement-voie-publique-emplacements.geojson');
  const spotsBackupPath = spotsPath + '.backup';
  const spotsPublicPath = path.join(PUBLIC_DATA_DIR, 'stationnement-voie-publique-emplacements.geojson');
  
  if (fs.existsSync(spotsBackupPath)) {
    console.log('Processing parking spots from backup...');
    const originalSize = fs.statSync(spotsBackupPath).size;
    const data = JSON.parse(fs.readFileSync(spotsBackupPath, 'utf8'));
    const simplified = simplifyParkingSpots(data);
    
    // Write simplified data to public/data only
    const simplifiedJson = JSON.stringify(simplified);
    fs.writeFileSync(spotsPublicPath, simplifiedJson, 'utf8');
    
    const newSize = fs.statSync(spotsPublicPath).size;
    const reduction = ((1 - newSize / originalSize) * 100).toFixed(2);
    console.log(`  Original size: ${(originalSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`  New size: ${(newSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`  Reduction: ${reduction}%`);
    console.log(`  Features: ${data.features.length} -> ${simplified.features.length}`);
    console.log(`  Saved to: ${spotsPublicPath}\n`);
  } else if (fs.existsSync(spotsPath)) {
    console.log('Processing parking spots...');
    const originalSize = fs.statSync(spotsPath).size;
    
    // Create backup
    const backupPath = spotsPath + '.backup';
    if (!fs.existsSync(backupPath)) {
      fs.copyFileSync(spotsPath, backupPath);
      console.log(`  Backup created: ${path.basename(backupPath)}`);
    }
    
    const data = JSON.parse(fs.readFileSync(spotsPath, 'utf8'));
    const simplified = simplifyParkingSpots(data);
    
    // Write simplified data to public/data only
    const simplifiedJson = JSON.stringify(simplified);
    fs.writeFileSync(spotsPublicPath, simplifiedJson, 'utf8');
    
    const newSize = fs.statSync(spotsPublicPath).size;
    const reduction = ((1 - newSize / originalSize) * 100).toFixed(2);
    console.log(`  Original size: ${(originalSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`  New size: ${(newSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`  Reduction: ${reduction}%`);
    console.log(`  Features: ${data.features.length} -> ${simplified.features.length}`);
    console.log(`  Saved to: ${spotsPublicPath}\n`);
  } else {
    console.log('Warning: stationnement-voie-publique-emplacements.geojson not found\n');
  }

  console.log('Dataset simplification complete!');
  console.log('Note: Original files have been backed up with .backup extension');
  console.log('Simplified datasets have been saved to public/data/ folder');
}

// Run the script
main();

