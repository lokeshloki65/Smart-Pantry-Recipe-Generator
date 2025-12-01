# 🍳 PantryChef - Smart Pantry Recipe Generator

A beautiful, free, and mobile-responsive web application that generates personalized recipes using AI (Google Gemini) based on ingredients you have at home.

## ✨ Features

- 🏷️ **Interactive Tag Input System** - Add ingredients as visual tags/chips
- 🎯 **Smart Filters** - Dietary preferences, meal types, and cooking time options
- 🤖 **AI-Powered** - Uses Google Gemini to generate creative, personalized recipes
- 📱 **Mobile-First Design** - Perfect on any device (iPhone SE to large desktop)
- 💾 **Save Favorites** - Save recipes locally in your browser
- 🎨 **Modern UI/UX** - Beautiful animations, loading states, and clean design
- 💯 **100% Free** - No subscriptions, no hidden costs

## 🚀 Quick Start

### Prerequisites

- Python 3.8 or higher
- Google Gemini API Key (free tier available)

### Installation

1. **Navigate to the project folder:**
   ```bash
   cd "D:\PROJECTS\ai recipe"
   ```

2. **Create a virtual environment (recommended):**
   ```bash
   python -m venv venv
   
   # Activate it:
   # Windows:
   venv\Scripts\activate
   # Mac/Linux:
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Get your free Google Gemini API key:**
   - Visit: https://makersuite.google.com/app/apikey
   - Click "Create API Key"
   - Copy your key

5. **Set your API key:**
   
   **Option A - Environment Variable (Recommended):**
   ```bash
   # Windows Command Prompt:
   set GEMINI_API_KEY=your-api-key-here
   
   # Windows PowerShell:
   $env:GEMINI_API_KEY="your-api-key-here"
   
   # Mac/Linux:
   export GEMINI_API_KEY="your-api-key-here"
   ```
   
   **Option B - Edit app.py:**
   Open `app.py` and replace:
   ```python
   GEMINI_API_KEY = os.getenv('GEMINI_API_KEY', 'YOUR_API_KEY_HERE')
   ```
   with:
   ```python
   GEMINI_API_KEY = os.getenv('GEMINI_API_KEY', 'your-actual-api-key-here')
   ```

6. **Run the application:**
   ```bash
   python app.py
   ```

7. **Open your browser:**
   Navigate to: http://localhost:5000

## 📖 How to Use

1. **Add Ingredients:**
   - Type an ingredient (e.g., "tomato") and press Enter
   - It becomes a closable tag below the input box
   - Add as many ingredients as you have

2. **Set Preferences (Optional):**
   - Choose dietary restrictions (Vegetarian, Vegan, Gluten-Free, Keto)
   - Select meal type (Breakfast, Lunch, Dinner, Snack)
   - Pick cooking time preference

3. **Generate Recipe:**
   - Click "Generate Recipe" button
   - Watch the chef think! 👨‍🍳
   - Get your personalized recipe with step-by-step instructions

4. **Save Favorites:**
   - Click the heart icon to save recipes
   - Access saved recipes anytime via "View Saved Recipes" button

## 🏗️ Project Structure

```
ai recipe/
├── app.py                 # Flask backend (API proxy to Gemini)
├── requirements.txt       # Python dependencies
├── templates/
│   └── index.html        # Main HTML structure
└── static/
    ├── style.css         # Modern CSS styling
    └── script.js         # Frontend JavaScript logic
```

## 🎨 Technology Stack

- **Frontend:** HTML5, CSS3 (Flexbox/Grid), Vanilla JavaScript (ES6+)
- **Backend:** Python Flask
- **AI Model:** Google Gemini API (gemini-pro)
- **Storage:** Browser LocalStorage (for saved recipes)

## 🔧 Configuration

### Customizing the AI Prompt

Edit the `build_prompt()` function in `app.py` to customize how recipes are generated.

### Styling

Modify `static/style.css` to change colors, fonts, or layout. CSS variables are defined at the top for easy theming:

```css
:root {
    --primary-color: #ff6b35;
    --secondary-color: #4ecdc4;
    --accent-color: #f7b731;
    /* ... */
}
```

## 📱 Mobile Responsiveness

The app is fully responsive with breakpoints at:
- **968px** - Tablet layout (filters become collapsible)
- **640px** - Mobile layout (optimized for small screens)

## 🐛 Troubleshooting

### "Failed to generate recipe"
- Check your API key is correctly set
- Verify your internet connection
- Check the browser console for detailed errors

### API Key Issues
- Ensure you copied the entire key without spaces
- Check if the key is active in Google AI Studio
- Free tier has rate limits (check your quota)

### Port Already in Use
If port 5000 is busy, change it in `app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=5001)  # Use different port
```

## 🎯 Future Enhancements

Potential features to add:
- [ ] Recipe sharing functionality
- [ ] Nutrition information display
- [ ] Print recipe option
- [ ] Multiple recipe suggestions
- [ ] Image generation for recipes
- [ ] Shopping list generator
- [ ] Recipe rating system

## 📄 License

This project is free to use for personal and educational purposes.

## 🤝 Contributing

Feel free to fork, modify, and enhance! Some ideas:
- Add more AI models
- Improve the prompt engineering
- Add more dietary filters
- Create recipe categories
- Add user accounts

## ⚠️ Important Notes

- This uses the free tier of Google Gemini API
- Rate limits apply to free tier (check Google's documentation)
- Saved recipes are stored locally in browser (cleared if you clear browser data)
- No user data is sent to any server except Google's Gemini API

## 🙏 Credits

Built with:
- Google Gemini AI
- Flask Framework
- Pure HTML/CSS/JavaScript

---

**Enjoy cooking with PantryChef! 👨‍🍳🍽️**
