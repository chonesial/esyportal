#!/bin/bash

echo "Finding and deleting all *:Zone.Identifier files..."

find . -type f -name '*:Zone.Identifier' -print -delete

echo "Done."
