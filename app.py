import os
import json
from flask import Flask, render_template, request, jsonify
import google.generativeai as genai
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configure Gemini
genai.configure(api_key=os.getenv('GEMINI_API_KEY'))

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/generate', methods=['POST'])
def generate_recipe():
    try:
        data = request.get_json()
        
        ingredients = data.get('ingredients', [])
        dietary = data.get('dietary', [])
        meal_type = data.get('mealType', 'Any')
        cooking_time = data.get('cookingTime', 'Any')
        
        if not ingredients:
            return jsonify({'error': 'Please provide at least one ingredient'}), 400
        
        # Construct the prompt for Gemini
        prompt = f"""You are a professional chef and recipe creator. Based on the following information, create a detailed, practical recipe.

AVAILABLE INGREDIENTS: {', '.join(ingredients)}

PREFERENCES:
- Dietary Requirements: {', '.join(dietary) if dietary else 'None'}
- Meal Type: {meal_type}
- Maximum Cooking Time: {cooking_time}

INSTRUCTIONS:
1. Create a recipe that primarily uses the provided ingredients
2. You may suggest common pantry staples (salt, pepper, oil) if needed
3. Make it practical and delicious
4. Follow the dietary restrictions strictly

You MUST respond with a valid JSON object (no markdown, no code blocks, just pure JSON) with this exact structure:
{{
  "recipe_name": "string",
  "description": "string (one sentence)",
  "cooking_time": "string (e.g., '25 minutes')",
  "servings": "string (e.g., '4 servings')",
  "difficulty": "string (Easy/Medium/Hard)",
  "ingredients": ["ingredient 1 with quantity", "ingredient 2 with quantity"],
  "instructions": ["step 1", "step 2", "step 3"],
  "chef_tips": ["tip 1", "tip 2"]
}}

Respond ONLY with the JSON object, nothing else."""

        # Call Gemini
        model = genai.GenerativeModel('gemini-pro')
        response = model.generate_content(prompt)
        
        # Parse the response
        response_text = response.text.strip()
        
        # Remove markdown code blocks if present
        if response_text.startswith('```'):
            response_text = response_text.split('```')[1]
            if response_text.startswith('json'):
                response_text = response_text[4:]
            response_text = response_text.strip()
        
        recipe_data = json.loads(response_text)
        
        return jsonify(recipe_data)
    
    except json.JSONDecodeError as e:
        return jsonify({'error': f'Failed to parse recipe data: {str(e)}'}), 500
    except Exception as e:
        return jsonify({'error': f'An error occurred: {str(e)}'}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)