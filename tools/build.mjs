// Copies the third-party browser builds the app loads (jsPDF and its autoTable plugin) into www/vendor.
import { mkdirSync, copyFileSync } from 'node:fs';

const files = [
  ['node_modules/jspdf/dist/jspdf.umd.min.js', 'www/vendor/jspdf.umd.min.js'],
  ['node_modules/jspdf-autotable/dist/jspdf.plugin.autotable.min.js', 'www/vendor/jspdf.plugin.autotable.min.js']
];
mkdirSync('www/vendor', { recursive: true });
for (const [from, to] of files) copyFileSync(from, to);
console.log('www/vendor ready');
