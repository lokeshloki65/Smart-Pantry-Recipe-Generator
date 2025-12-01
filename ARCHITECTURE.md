# 🔄 PantryChef - Data Flow & Architecture

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        USER BROWSER                          │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                                                         │  │
│  │                   index.html (View)                    │  │
│  │  ┌──────────────────────────────────────────────┐     │  │
│  │  │  • Ingredient Input                          │     │  │
│  │  │  • Filter Checkboxes/Dropdowns/Radio        │     │  │
│  │  │  • Generate Button                           │     │  │
│  │  │  • Recipe Display Card                       │     │  │
│  │  │  • Saved Recipes Modal                       │     │  │
│  │  └──────────────────────────────────────────────┘     │  │
│  │                                                         │  │
│  └───────────────────┬─────────────────────────────────────┘  │
│                      │                                      │
│                      │ User Interactions                    │
│                      ↓                                      │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                                                         │  │
│  │               script.js (Controller)                   │  │
│  │  ┌──────────────────────────────────────────────┐     │  │
│  │  │  • Event Listeners                           │     │  │
│  │  │  • Tag Management                            │     │  │
│  │  │  • Filter Collection                         │     │  │
│  │  │  • API Calls (fetch)                         │     │  │
│  │  │  • Recipe Rendering                          │     │  │
│  │  │  • LocalStorage Management                   │     │  │
│  │  └──────────────────────────────────────────────┘     │  │
│  │                                                         │  │
│  └───────────────────┬───────────────────┬─────────────────┘  │
│                      │                   │                  │
│                      │                   │                  │
│          POST Request│                   │Store/Retrieve    │
│    /api/generate     │                   │                  │
│                      ↓                   ↓                  │
│              ┌───────────────┐   ┌──────────────┐          │
│              │  Python API   │   │ localStorage │          │
│              │   (Flask)     │   │  (Browser)   │          │
│              └───────┬───────┘   └──────────────┘          │
└──────────────────────┼─────────────────────────────────────┘
                       │
                       │ API Call
                       ↓
        ┌──────────────────────────────┐
        │   Google Gemini API          │
        │   (gemini-pro model)         │
        │                              │
        │  • Receives Prompt           │
        │  • Processes with AI         │
        │  • Returns JSON Recipe       │
        └──────────────────────────────┘
```

---

## Data Flow Sequence

### 1. User Input Phase
```
User Types Ingredient
        ↓
JavaScript Captures "Enter" Key
        ↓
Add to ingredients[] array
        ↓
Create Tag Element in DOM
        ↓
Display Visual Tag with Remove Button
```

### 2. Recipe Generation Phase
```
User Clicks "Generate Recipe"
        ↓
JavaScript Validates Input (ingredients.length > 0)
        ↓
Collect All Filter Values
        ↓
Show Loading Animation
        ↓
POST Request to /api/generate
        ↓
Flask Backend Receives Request
        ↓
Build Detailed Prompt for Gemini
        ↓
Call Gemini API
        ↓
Gemini Processes Request (3-8 seconds)
        ↓
Gemini Returns JSON Response
        ↓
Flask Parses & Validates JSON
        ↓
Return JSON to Frontend
        ↓
JavaScript Receives Response
        ↓
Hide Loading Animation
        ↓
Populate Recipe Card with Data
        ↓
Display Recipe Card with Animation
```

### 3. Save Recipe Phase
```
User Clicks Save (Heart Icon)
        ↓
Check if Already Saved
        ↓
If Not Saved:
    └→ Add to savedRecipes array
    └→ Add timestamp
    └→ Store in localStorage
    └→ Update heart icon (red)
        ↓
If Already Saved:
    └→ Remove from savedRecipes array
    └→ Update localStorage
    └→ Update heart icon (white)
        ↓
Update Save Count Badge
        ↓
Show Toast Notification
```

### 4. View Saved Recipes Phase
```
User Clicks "View Saved Recipes"
        ↓
Read from localStorage
        ↓
Parse Saved Recipes Array
        ↓
If Empty:
    └→ Show Empty State Message
        ↓
If Has Recipes:
    └→ Render List of Recipe Items
    └→ Attach Click Handlers
        ↓
Open Modal with Slide Animation
        ↓
User Clicks a Saved Recipe
        ↓
Load That Recipe into Main View
        ↓
Close Modal
```

---

## Data Structures

### Frontend (JavaScript)

#### Ingredients Array
```javascript
ingredients = [
    "tomato",
    "pasta",
    "garlic",
    "olive oil"
]
```

#### Filter Object
```javascript
filters = {
    dietary: ["vegetarian", "gluten-free"],
    mealType: "dinner",
    cookingTime: "quick"
}
```

#### Recipe Object (Received from API)
```javascript
currentRecipe = {
    recipe_name: "Quick Tomato Pasta",
    cooking_time: "15 minutes",
    servings: "2 people",
    ingredients: [
        "200g pasta",
        "2 large tomatoes, diced",
        "3 cloves garlic, minced",
        "2 tbsp olive oil"
    ],
    instructions: [
        "Boil pasta according to package directions",
        "Heat oil in a pan, sauté garlic until fragrant",
        "Add tomatoes and cook for 5 minutes",
        "Mix cooked pasta with sauce",
        "Serve hot"
    ],
    chef_tips: [
        "Use fresh tomatoes for best flavor",
        "Reserve pasta water to adjust sauce consistency"
    ]
}
```

#### Saved Recipes Array (localStorage)
```javascript
savedRecipes = [
    {
        recipe_name: "Quick Tomato Pasta",
        cooking_time: "15 minutes",
        servings: "2 people",
        ingredients: [...],
        instructions: [...],
        chef_tips: [...],
        savedAt: "2024-01-15T10:30:00.000Z"
    },
    {
        recipe_name: "Veggie Stir Fry",
        // ... more recipe data
        savedAt: "2024-01-14T08:15:00.000Z"
    }
]
```

### Backend (Python)

#### Request Payload
```python
{
    "ingredients": ["tomato", "pasta", "garlic"],
    "dietary": ["vegetarian"],
    "meal_type": "dinner",
    "cooking_time": "quick"
}
```

#### Gemini Prompt (Constructed)
```python
prompt = """
You are a professional chef...

Create a dinner recipe using: tomato, pasta, garlic

Requirements:
- Dietary preferences: vegetarian
- Cooking time: less than 15 minutes
...

Return ONLY JSON:
{
  "recipe_name": "...",
  "cooking_time": "...",
  ...
}
"""
```

#### Gemini Response (Raw)
```python
response.text = """```json
{
  "recipe_name": "Quick Tomato Pasta",
  "cooking_time": "15 minutes",
  "servings": "2 people",
  "ingredients": [...],
  "instructions": [...],
  "chef_tips": [...]
}
```"""
```

#### Cleaned & Parsed Response
```python
recipe_data = {
    "recipe_name": "Quick Tomato Pasta",
    "cooking_time": "15 minutes",
    "servings": "2 people",
    "ingredients": [...],
    "instructions": [...],
    "chef_tips": [...]
}
```

---

## File Interaction Diagram

```
┌──────────────────┐
│   index.html     │  ←── Loads static assets
│                  │
│  <link href="/static/style.css">
│  <script src="/static/script.js">
└──────────────────┘
         ↓
    Rendered by
         ↓
┌──────────────────┐
│     Flask        │
│   app.route('/')  │
│                  │
│ render_template('index.html')
└──────────────────┘
         ↓
    API Endpoint
         ↓
┌──────────────────┐
│     Flask        │
│ /api/generate    │
│                  │
│ • Receives POST
│ • Calls Gemini
│ • Returns JSON
└──────────────────┘
```

---

## API Communication

### Request Format
```http
POST /api/generate HTTP/1.1
Content-Type: application/json

{
  "ingredients": ["tomato", "pasta"],
  "dietary": ["vegetarian"],
  "meal_type": "dinner",
  "cooking_time": "quick"
}
```

### Response Format (Success)
```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "recipe_name": "Quick Tomato Pasta",
  "cooking_time": "15 minutes",
  "servings": "2 people",
  "ingredients": [...],
  "instructions": [...],
  "chef_tips": [...]
}
```

### Response Format (Error)
```http
HTTP/1.1 500 Internal Server Error
Content-Type: application/json

{
  "error": "Failed to generate recipe: API key invalid"
}
```

---

## State Management

### Application States

1. **Initial State**
   - Empty ingredients list
   - Default filters selected
   - Recipe card hidden
   - Loading state hidden

2. **Input State**
   - Ingredients being added
   - Tags appearing
   - Filters being adjusted
   - Generate button enabled

3. **Loading State**
   - Recipe card hidden
   - Loading animation visible
   - Generate button disabled
   - User cannot interact

4. **Recipe Display State**
   - Recipe card visible and populated
   - Loading animation hidden
   - Save button interactive
   - Generate button enabled

5. **Modal State**
   - Saved recipes modal visible
   - Main page slightly dimmed
   - Scroll locked on body
   - Click outside to close

### LocalStorage Schema

```javascript
// Key: "savedRecipes"
// Value: JSON string of array

localStorage.setItem('savedRecipes', JSON.stringify([
  {
    recipe_name: "...",
    cooking_time: "...",
    servings: "...",
    ingredients: [...],
    instructions: [...],
    chef_tips: [...],
    savedAt: "ISO 8601 timestamp"
  }
]))
```

---

## Error Handling Flow

```
Try Generate Recipe
        ↓
   ┌────┴────┐
   │ Success │
   └────┬────┘
        ↓
   Display Recipe
        
   ┌────┴────┐
   │  Error  │
   └────┬────┘
        ↓
   Catch in try/catch
        ↓
   Log to Console
        ↓
   Show Toast Message
        ↓
   Hide Loading State
        ↓
   Re-enable Generate Button
```

---

## Performance Optimization Points

1. **Debounced Search** (if implemented)
   - Avoid excessive API calls
   
2. **Lazy Loading** (if implemented)
   - Load images on demand

3. **CSS Animations**
   - GPU-accelerated transforms
   - Minimal repaints

4. **LocalStorage**
   - Instant retrieval
   - No server requests

5. **Event Delegation**
   - Single listener for tags
   - Efficient DOM updates

---

This architecture ensures:
- ✅ Clear separation of concerns
- ✅ Maintainable codebase
- ✅ Scalable structure
- ✅ Fast user experience
- ✅ Privacy-focused design
