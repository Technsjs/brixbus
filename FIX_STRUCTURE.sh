#!/bin/bash

# Script to fix the folder structure

cd /Users/apple/Documents/swiftproject/briconnix_business/bweb

echo "Moving components and lib to src/..."
mv components src/
mv lib src/

echo "Renaming store to business..."
mv src/app/store src/app/business

echo "Done! Structure fixed."
echo ""
echo "New structure:"
echo "src/"
echo "  ├── app/"
echo "  │   └── business/[slug]/"
echo "  ├── components/"
echo "  └── lib/"

