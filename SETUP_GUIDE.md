# 📋 Complete Setup Guide for PantryChef

This guide will walk you through setting up PantryChef step-by-step, even if you're new to programming.

## 📦 What You Need

1. **Python** - The programming language (free download)
2. **Google Gemini API Key** - For AI recipe generation (free)
3. **A web browser** - Chrome, Firefox, Edge, Safari, etc.
4. **10 minutes** - That's all!

---

## 🎯 Step 1: Install Python

### Windows:
1. Go to https://www.python.org/downloads/
2. Click "Download Python 3.x.x"
3. Run the installer
4. ⚠️ **IMPORTANT:** Check "Add Python to PATH" before installing
5. Click "Install Now"

### Mac:
1. Open Terminal (search for "Terminal" in Spotlight)
2. Install Homebrew if you don't have it:
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```
3. Install Python:
   ```bash
   brew install python3
   ```

### Verify Installation:
Open Command Prompt (Windows) or Terminal (Mac) and type:
```bash
python --version
```
You should see something like "Python 3.x.x"

---

## 🔑 Step 2: Get Your Free Gemini API Key

1. **Go to Google AI Studio:**
   - Visit: https://makersuite.google.com/app/apikey
   
2. **Sign in with your Google account**

3. **Create API Key:**
   - Click "Create API Key"
   - Choose "Create API key in new project" (or select existing project)
   - Click "Create API Key"
   
4. **Copy your key:**
   - Your key looks like: `AIzaSyD...` (about 39 characters)
   - **Keep it safe!** Don't share it publicly
   - Write it down or save it in a text file

---

## 🚀 Step 3: Set Up PantryChef

### Windows Users:

1. **Open Command Prompt:**
   - Press `Win + R`
   - Type `cmd` and press Enter

2. **Navigate to the project:**
   ```cmd
   cd "D:\PROJECTS\ai recipe"
   ```

3. **Create virtual environment:**
   ```cmd
   python -m venv venv
   ```

4. **Activate virtual environment:**
   ```cmd
   venv\Scripts\activate
   ```
   You should see `(venv)` appear at the start of your command line.

5. **Install dependencies:**
   ```cmd
   pip install -r requirements.txt
   ```
   This will take 1-2 minutes. Wait until it finishes.

6. **Set your API key:**
   ```cmd
   set GEMINI_API_KEY=your-actual-api-key-here
   ```
   Replace `your-actual-api-key-here` with the key you copied earlier.

7. **Start the app:**
   ```cmd
   python app.py
   ```

### Mac/Linux Users:

1. **Open Terminal:**
   - Press `Cmd + Space`
   - Type "Terminal" and press Enter

2. **Navigate to the project:**
   ```bash
   cd "/Volumes/YourDrive/PROJECTS/ai recipe"
   ```
   (Adjust the path to where you stored the project)

3. **Make start script executable:**
   ```bash
   chmod +x start.sh
   ```

4. **Edit the start script or set environment variable:**
   ```bash
   export GEMINI_API_KEY="your-actual-api-key-here"
   ```

5. **Run the start script:**
   ```bash
   ./start.sh
   ```

---

## 🌐 Step 4: Use PantryChef

1. **Open your web browser**

2. **Go to:**
   ```
   http://localhost:5000
   ```

3. **Start cooking!**
   - Add ingredients (type and press Enter)
   - Choose your preferences
   - Click "Generate Recipe"
   - Save your favorites!

---

## 🎉 Alternative: Quick Start (Windows)

If you're on Windows, just double-click `start.bat` file!

**Before running start.bat:**
1. Open Command Prompt
2. Set your API key:
   ```cmd
   set GEMINI_API_KEY=your-key-here
   ```
3. Then double-click `start.bat`

---

## 🐛 Troubleshooting

### Problem: "Python is not recognized"
**Solution:** 
- Reinstall Python and check "Add Python to PATH"
- Or add Python to PATH manually (Google: "add python to path windows")

### Problem: "Failed to generate recipe"
**Solution:**
- Check your API key is correct
- Make sure you have internet connection
- Check if you've exceeded the free tier limit (60 requests/minute)

### Problem: "Port 5000 is already in use"
**Solution:**
1. Open `app.py`
2. Find the last line: `app.run(debug=True, host='0.0.0.0', port=5000)`
3. Change `5000` to `5001` or another number
4. Access the app at `http://localhost:5001` instead

### Problem: "ModuleNotFoundError"
**Solution:**
- Make sure you activated the virtual environment (you should see `(venv)`)
- Run `pip install -r requirements.txt` again

---

## 💡 Tips

### Tip 1: Save Your API Key Permanently (Windows)
Instead of setting the key every time, add it to your environment variables:
1. Right-click "This PC" → Properties
2. Click "Advanced system settings"
3. Click "Environment Variables"
4. Under "User variables", click "New"
5. Variable name: `GEMINI_API_KEY`
6. Variable value: your actual key
7. Click OK on all windows

### Tip 2: Running on Your Phone
1. Find your computer's IP address:
   - Windows: `ipconfig` (look for IPv4 Address)
   - Mac: `ifconfig` (look for inet)
2. On your phone's browser, go to: `http://YOUR-IP-ADDRESS:5000`
3. Make sure your phone and computer are on the same WiFi network

### Tip 3: Keeping the Server Running
- Don't close the Command Prompt/Terminal window
- To stop the server, press `Ctrl + C`

---

## 📚 Understanding the Project

### What does each file do?

- **app.py** - The brain (connects to Gemini AI)
- **templates/index.html** - The structure (what you see)
- **static/style.css** - The beauty (colors, layout)
- **static/script.js** - The behavior (interactive features)
- **requirements.txt** - List of required Python packages

### How does it work?

1. You enter ingredients in the browser
2. JavaScript sends them to Python (app.py)
3. Python asks Gemini AI for a recipe
4. Gemini sends back a recipe in JSON format
5. JavaScript displays the beautiful recipe card

---

## 🎓 Next Steps

Once you're comfortable, try:
- Customizing colors in `style.css`
- Modifying the AI prompt in `app.py`
- Adding new filter options
- Creating your own features

---

## 🆘 Still Having Issues?

1. **Check the README.md** for more details
2. **Read error messages carefully** - they often tell you what's wrong
3. **Google the error** - someone probably solved it before
4. **Check your API key** - most issues come from incorrect keys

---

## ✅ Success Checklist

- [ ] Python installed and added to PATH
- [ ] Gemini API key obtained
- [ ] Project folder in the right location
- [ ] Virtual environment created and activated
- [ ] Dependencies installed
- [ ] API key set as environment variable
- [ ] App running at localhost:5000
- [ ] Browser showing PantryChef interface

---

**Congratulations! You're now ready to generate amazing recipes with PantryChef! 🎉👨‍🍳**
