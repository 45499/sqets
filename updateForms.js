const fs = require('fs');
const path = require('path');

const formsDir = path.join(__dirname, '../../GLR/pesticides-app1.1-main/src/pages');
const formFiles = [
  'RiskAssessment.jsx',
  'MosquitoChecklist.jsx',
  'MonthlyActivityReport.jsx',
  'IPMChecklist.jsx',
  'GapAnalysis.jsx',
  'EFKChecklist.jsx',
  'DengueReport.jsx',
  'CatCageMonitoring.jsx',
  'BaitStationMonitoring.jsx'
];

formFiles.forEach(file => {
    let filePath = path.join(formsDir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // 1. Add import if not present
    if (!content.includes(`import { useAppData } from '../context/AppDataContext';`)) {
        content = content.replace(/(import.*react-router-dom.*)/i, `$1\nimport { useAppData } from '../context/AppDataContext';`);
    }

    // 2. Destructure addInspection
    if (!content.includes('addInspection')) {
        content = content.replace(/const clientName = queryParams\.get\('client'\) \|\| 'Selected Client';/, 
        `const clientName = queryParams.get('client') || 'Selected Client';\n  const { addInspection } = useAppData();`);
    }

    // 3. Update handleSubmit
    const formName = file.replace('.jsx', '');
    const replacementMatch = content.match(/alert\(['`](.*?)['`]\);[\r\n\s]+navigate\(-1\);/);
    if (replacementMatch) {
         if (!content.includes('addInspection({')) {
             const alertStr = replacementMatch[0]; // e.g. "alert('Form saved successfully!');\n    navigate(-1);"
             const updated = `addInspection({
      inspector: 'Current User', 
      client: clientName,
      type: '${formName}'
    });

    ${alertStr}`;
             content = content.replace(alertStr, updated);
         }
    } else {
        // Fallback for simple handleSubmit if structure differs
        if(content.includes('if (!canEdit) return;')) {
           content = content.replace(/if \(!canEdit\) return;/g, `if (!canEdit) return;\n    addInspection({ inspector: 'Current User', client: clientName, type: '${formName}' });`);
        }
    }

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${file}`);
});
