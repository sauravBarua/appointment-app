#!/bin/bash

echo "=== UNUSED FILES ANALYSIS ==="
echo ""

cd /c/Users/saura/OneDrive/Bureau/projects/appointment-app-server

echo "1. Empty files:"
find src -name "*.ts" -type f -empty
echo ""

echo "2. Files with no exports:"
find src -name "*.ts" -type f -exec grep -L "export" {} \;
echo ""

echo "3. Files smaller than 3 lines:"
find src -name "*.ts" -type f -exec wc -l {} + | awk '$1 < 3 {print $0}' | grep -v "total"
echo ""

echo "4. Checking specific potentially unused files:"

# Check admin.constants
echo "- admin.constants.ts usage:"
grep -r "admin\.constants" src/ || echo "  NOT USED"

echo ""

echo "5. Files that are never imported (excluding entry points):"
echo "Checking each TypeScript file for import usage..."

for file in $(find src -name "*.ts" -type f | grep -v "server.ts" | grep -v "app.ts"); do
    basename_file=$(basename "$file" .ts)
    dirname_file=$(dirname "$file")
    
    # Skip checking server.ts and app.ts as they are entry points
    if [[ "$basename_file" == "server" || "$basename_file" == "app" ]]; then
        continue
    fi
    
    # Check if this file is imported anywhere
    imported=$(grep -r "import.*$basename_file" src/ | grep -v "$file:" | wc -l)
    
    if [[ $imported -eq 0 ]]; then
        # Double check with relative path patterns
        relative_imported=$(grep -r "import.*\./$basename_file" src/ | wc -l)
        dot_imported=$(grep -r "import.*\.\..*$basename_file" src/ | wc -l)
        
        total_imports=$((imported + relative_imported + dot_imported))
        
        if [[ $total_imports -eq 0 ]]; then
            echo "  POTENTIALLY UNUSED: $file"
        fi
    fi
done

echo ""
echo "=== ANALYSIS COMPLETE ==="
