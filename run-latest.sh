#!/bin/bash

# Find most recently modified .ts file in src/
FILE=$(ls -t src/*.ts | head -n 1)

echo "Running: $FILE"
ts-node-esm "$FILE"
