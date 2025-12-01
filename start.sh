#!/bin/bash

echo "========================================"
echo "PantryChef - Quick Start Script"
echo "========================================"
echo ""

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
    echo ""
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate
echo ""

# Install dependencies
echo "Installing dependencies..."
pip install -r requirements.txt
echo ""

# Check for API key
if [ -z "$GEMINI_API_KEY" ]; then
    echo "========================================"
    echo "WARNING: GEMINI_API_KEY not set!"
    echo "========================================"
    echo ""
    echo "Please set your API key first:"
    echo "  1. Get free key: https://makersuite.google.com/app/apikey"
    echo "  2. Run: export GEMINI_API_KEY='your-key-here'"
    echo "  3. Or edit app.py directly"
    echo ""
    echo "Then run this script again."
    echo "========================================"
    exit 1
fi

# Start the application
echo "Starting PantryChef..."
echo ""
echo "Open your browser at: http://localhost:5000"
echo "Press Ctrl+C to stop the server"
echo ""
python app.py
