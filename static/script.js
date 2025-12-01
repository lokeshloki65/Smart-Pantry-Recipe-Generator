// ===============================================
// STATE MANAGEMENT
// ===============================================
const state = {
    ingredients: [],
    currentRecipe: null
};

// ===============================================
// DOM ELEMENTS
// ===============================================
const elements = {
    ingredientInput: document.getElementById('ingredientInput'),
    tagsContainer: document.getElementById('tagsContainer'),
    clearAllBtn: document.getElementById('clearAllBtn'),
    generateBtn: document.getElementById('generateBtn'),
    loadingContainer: document.getElementById('loadingContainer'),
    recipeSection: document.getElementById('recipeSection'),
    recipeCard: document.getElementById('recipeCard'),
    toggleFilters: document.getElementById('toggleFilters'),
    filtersContainer: document.getElementById('filtersContainer'),
    viewSavedBtn: document.getElementById('viewSavedBtn'),
    savedModal: document.getElementById('savedModal'),
    closeModal: document.getElementById('closeModal'),
    savedRecipesList: document.getElementById('savedRecipesList')
};

// ===============================================
// INGREDIENT TAG SYSTEM
// ===============================================
function addIngredient(ingredient) {
    const trimmed = ingredient.trim();
    
    if (!trimmed) return;
    
    // Check for duplicates (case-insensitive)
    if (state.ingredients.some(item => item.toLowerCase() === trimmed.toLowerCase())) {
        showNotification('Ingredient already added!', 'warning');
        return;
    }
    
    state.ingredients.push(trimmed);
    renderTags();
    elements.ingredientInput.value = '';
    console.log('Current ingredients:', state.ingredients); // Debug
}

function removeIngredient(index) {
    state.ingredients.splice(index, 1);
    renderTags();
}

function renderTags() {
    elements.tagsContainer.innerHTML = ''; // Clear first
    
    if (state.ingredients.length === 0) {
        const emptyMsg = document.createElement('p');
        emptyMsg.style.cssText = 'color: var(--text-light); margin: auto; text-align: center;';
        emptyMsg.textContent = 'No ingredients added yet. Start typing!';
        elements.tagsContainer.appendChild(emptyMsg);
        return;
    }
    
    // Create tags using DOM (not innerHTML to avoid escaping issues)
    state.ingredients.forEach((ingredient, index) => {
        const tag = document.createElement('div');
        tag.className = 'tag';
        
        const span = document.createElement('span');
        span.textContent = ingredient;
        
        const removeBtn = document.createElement('button');
        removeBtn.className = 'tag-remove';
        removeBtn.innerHTML = '&times;';
        removeBtn.setAttribute('data-index', index);
        removeBtn.addEventListener('click', function() {
            removeIngredient(parseInt(this.getAttribute('data-index')));
        });
        
        tag.appendChild(span);
        tag.appendChild(removeBtn);
        elements.tagsContainer.appendChild(tag);
    });
}

// ===============================================
// EVENT LISTENERS
// ===============================================
elements.ingredientInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        addIngredient(e.target.value);
    }
});

// Also allow adding on blur or button click if needed
elements.ingredientInput.addEventListener('blur', () => {
    if (elements.ingredientInput.value.trim()) {
        // Optionally add on blur - comment out if you only want Enter key
        // addIngredient(elements.ingredientInput.value);
    }
});

elements.clearAllBtn.addEventListener('click', () => {
    state.ingredients = [];
    renderTags();
    showNotification('All ingredients cleared', 'info');
});

elements.generateBtn.addEventListener('click', generateRecipe);

// Toggle filters on mobile
elements.toggleFilters.addEventListener('click', () => {
    elements.filtersContainer.classList.toggle('collapsed');
    const icon = elements.toggleFilters.querySelector('.toggle-icon');
    icon.textContent = elements.filtersContainer.classList.contains('collapsed') ? '▶' : '▼';
});

// Sidebar header click for mobile
document.querySelector('.sidebar-header').addEventListener('click', (e) => {
    if (window.innerWidth <= 640 && !e.target.closest('.toggle-filters')) {
        elements.toggleFilters.click();
    }
});

// Modal controls
elements.viewSavedBtn.addEventListener('click', showSavedRecipes);
elements.closeModal.addEventListener('click', () => {
    elements.savedModal.classList.remove('active');
});
elements.savedModal.addEventListener('click', (e) => {
    if (e.target === elements.savedModal) {
        elements.savedModal.classList.remove('active');
    }
});

// ===============================================
// GATHER FILTER DATA
// ===============================================
function getFilterData() {
    const dietary = Array.from(document.querySelectorAll('input[name="dietary"]:checked'))
        .map(cb => cb.value);
    
    const mealType = document.getElementById('mealType').value;
    
    const cookingTime = document.querySelector('input[name="cookingTime"]:checked').value;
    
    return { dietary, mealType, cookingTime };
}

// ===============================================
// GENERATE RECIPE (API CALL)
// ===============================================
async function generateRecipe() {
    // Validate ingredients
    if (!state.ingredients || state.ingredients.length === 0) {
        showNotification('Please add at least one ingredient!', 'error');
        elements.ingredientInput.focus();
        return;
    }
    
    const filters = getFilterData();
    
    // Show loading
    elements.recipeSection.classList.remove('active');
    elements.loadingContainer.classList.add('active');
    
    // Scroll to loading
    elements.loadingContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    try {
        const response = await fetch('/api/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                ingredients: state.ingredients,
                ...filters
            })
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Failed to generate recipe');
        }
        
        state.currentRecipe = data;
        displayRecipe(data);
        
    } catch (error) {
        console.error('Error:', error);
        showNotification(error.message || 'Failed to generate recipe. Please try again.', 'error');
        elements.loadingContainer.classList.remove('active');
    }
}

// ===============================================
// DISPLAY RECIPE
// ===============================================
function displayRecipe(recipe) {
    elements.loadingContainer.classList.remove('active');
    
    // Validate recipe data
    if (!recipe || !recipe.recipe_name) {
        showNotification('Invalid recipe data received', 'error');
        return;
    }
    
    const ingredientsList = (recipe.ingredients || [])
        .map(item => `<li>${escapeHtml(item)}</li>`)
        .join('');
    
    const instructionsList = (recipe.instructions || [])
        .map(item => `<li>${escapeHtml(item)}</li>`)
        .join('');
    
    const tipsList = (recipe.chef_tips || [])
        .map(item => `<li>${escapeHtml(item)}</li>`)
        .join('');
    
    elements.recipeCard.innerHTML = `
        <div class="recipe-header">
            <h2 class="recipe-title">${escapeHtml(recipe.recipe_name)}</h2>
            <p class="recipe-description">${escapeHtml(recipe.description || '')}</p>
            <div class="recipe-meta">
                <div class="meta-item">
                    <span class="meta-icon">⏱️</span>
                    <span>${escapeHtml(recipe.cooking_time || 'N/A')}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-icon">🍽️</span>
                    <span>${escapeHtml(recipe.servings || 'N/A')}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-icon">📊</span>
                    <span>${escapeHtml(recipe.difficulty || 'N/A')}</span>
                </div>
            </div>
        </div>
        
        <div class="recipe-ingredients">
            <h3 class="recipe-section-title">🛒 Ingredients</h3>
            <ul>${ingredientsList}</ul>
        </div>
        
        <div class="recipe-instructions">
            <h3 class="recipe-section-title">👨‍🍳 Instructions</h3>
            <ol>${instructionsList}</ol>
        </div>
        
        <div class="recipe-tips">
            <h3 class="recipe-section-title">💡 Chef's Tips</h3>
            <ul>${tipsList}</ul>
        </div>
        
        <div class="recipe-actions">
            <button class="btn btn-save" id="saveRecipeBtn">
                💾 Save Recipe
            </button>
            <button class="btn btn-primary" id="generateAnotherBtn">
                ✨ Generate Another
            </button>
        </div>
    `;
    
    // Add event listeners to new buttons
    document.getElementById('saveRecipeBtn').addEventListener('click', saveRecipe);
    document.getElementById('generateAnotherBtn').addEventListener('click', generateRecipe);
    
    elements.recipeSection.classList.add('active');
    elements.recipeSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===============================================
// UTILITY: ESCAPE HTML
// ===============================================
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===============================================
// SAVE RECIPE TO LOCALSTORAGE
// ===============================================
function saveRecipe() {
    if (!state.currentRecipe) return;
    
    const saved = JSON.parse(localStorage.getItem('savedRecipes') || '[]');
    
    // Check if already saved
    const exists = saved.some(r => r.recipe_name === state.currentRecipe.recipe_name);
    if (exists) {
        showNotification('Recipe already saved!', 'info');
        return;
    }
    
    saved.push({
        ...state.currentRecipe,
        savedAt: new Date().toISOString()
    });
    
    localStorage.setItem('savedRecipes', JSON.stringify(saved));
    showNotification('Recipe saved successfully! 🎉', 'success');
    
    // Update button state
    const saveBtn = document.getElementById('saveRecipeBtn');
    if (saveBtn) {
        saveBtn.classList.add('saved');
        saveBtn.innerHTML = '✓ Saved';
    }
}

// ===============================================
// SHOW SAVED RECIPES
// ===============================================
function showSavedRecipes() {
    const saved = JSON.parse(localStorage.getItem('savedRecipes') || '[]');
    
    if (saved.length === 0) {
        elements.savedRecipesList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📭</div>
                <p>No saved recipes yet. Generate and save your favorites!</p>
            </div>
        `;
    } else {
        elements.savedRecipesList.innerHTML = '';
        
        // Reverse to show newest first
        [...saved].reverse().forEach((recipe, displayIndex) => {
            const actualIndex = saved.length - 1 - displayIndex;
            
            const item = document.createElement('div');
            item.className = 'saved-recipe-item';
            item.innerHTML = `
                <h3>${escapeHtml(recipe.recipe_name)}</h3>
                <p>${escapeHtml(recipe.description || '')}</p>
                <div style="display: flex; gap: 1rem; margin-top: 0.5rem; font-size: 0.9rem; color: var(--text-light);">
                    <span>⏱️ ${escapeHtml(recipe.cooking_time || 'N/A')}</span>
                    <span>🍽️ ${escapeHtml(recipe.servings || 'N/A')}</span>
                </div>
            `;
            
            item.addEventListener('click', () => loadSavedRecipe(actualIndex));
            elements.savedRecipesList.appendChild(item);
        });
    }
    
    elements.savedModal.classList.add('active');
}

// ===============================================
// LOAD SAVED RECIPE
// ===============================================
function loadSavedRecipe(index) {
    const saved = JSON.parse(localStorage.getItem('savedRecipes') || '[]');
    const recipe = saved[index];
    
    if (recipe) {
        state.currentRecipe = recipe;
        displayRecipe(recipe);
        elements.savedModal.classList.remove('active');
    }
}

// ===============================================
// NOTIFICATION SYSTEM
// ===============================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    
    const colors = {
        error: '#ef4444',
        success: '#10b981',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
        font-weight: 500;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===============================================
// INITIALIZE
// ===============================================
document.addEventListener('DOMContentLoaded', () => {
    renderTags();
    
    // Collapse filters on mobile by default
    if (window.innerWidth <= 640) {
        elements.filtersContainer.classList.add('collapsed');
        const icon = elements.toggleFilters.querySelector('.toggle-icon');
        if (icon) icon.textContent = '▶';
    }
    
    console.log('PantryChef initialized!');
});