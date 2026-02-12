import React, { useState } from 'react';
import { Star, ShoppingCart, Calendar, Search, ChefHat, Clock, Users, Plus, Minus, Trash2, Check, Heart, Filter } from 'lucide-react';

// Sample recipe data with variety
const INITIAL_RECIPES = [
  {
    id: 1,
    title: "Classic Margherita Pizza",
    category: "Italian",
    difficulty: "Medium",
    prepTime: 20,
    cookTime: 15,
    baseServings: 4,
    image: "🍕",
    description: "Authentic Neapolitan-style pizza with fresh mozzarella and basil",
    ingredients: [
      { id: "0001", name: "pizza dough", amount: 500, unit: "g" },
      { id: "0002", name: "San Marzano tomatoes", amount: 400, unit: "g" },
      { id: "0003", name: "fresh mozzarella", amount: 250, unit: "g" },
      { id: "0004", name: "fresh basil", amount: 10, unit: "piece" },
      { id: "0005", name: "extra virgin olive oil", amount: 3, unit: "tbsp" },
      { id: "0006", name: "salt", amount: 1, unit: "tsp" }
    ],
    steps: [
      { id: "s1", title: "Preheat oven", content: "Preheat your oven to 475°F (245°C). If you have a pizza stone, place it in the oven now.", timerSeconds: 900 },
      { id: "s2", title: "Prepare sauce", content: "Crush {0002} with your hands and mix with {0006} and 1 tbsp of {0005}.", timerSeconds: null },
      { id: "s3", title: "Shape dough", content: "Stretch {0001} into a 12-inch round on a floured surface.", timerSeconds: null },
      { id: "s4", title: "Assemble pizza", content: "Spread sauce on dough, tear {0003} over top, drizzle with remaining {0005}.", timerSeconds: null },
      { id: "s5", title: "Bake", content: "Bake for 12-15 minutes until crust is golden and cheese is bubbly.", timerSeconds: 840 },
      { id: "s6", title: "Garnish", content: "Top with fresh {0004} leaves immediately after removing from oven.", timerSeconds: null }
    ],
    ratings: [4.8, 5, 4.5, 5, 4.9],
    reviews: [
      { user: "Maria", rating: 5, comment: "Best pizza recipe I've tried!", date: "2024-01-15" },
      { user: "John", rating: 4.5, comment: "Great taste, needed a bit more cooking time in my oven.", date: "2024-01-20" }
    ],
    tags: ["dinner", "vegetarian", "italian"]
  },
  {
    id: 2,
    title: "Thai Green Curry",
    category: "Thai",
    difficulty: "Easy",
    prepTime: 15,
    cookTime: 25,
    baseServings: 6,
    image: "🍛",
    description: "Creamy coconut curry with vegetables and aromatic spices",
    ingredients: [
      { id: "0001", name: "green curry paste", amount: 4, unit: "tbsp" },
      { id: "0002", name: "coconut milk", amount: 800, unit: "ml" },
      { id: "0003", name: "chicken breast", amount: 500, unit: "g" },
      { id: "0004", name: "bamboo shoots", amount: 200, unit: "g" },
      { id: "0005", name: "Thai basil", amount: 30, unit: "g" },
      { id: "0006", name: "fish sauce", amount: 2, unit: "tbsp" },
      { id: "0007", name: "palm sugar", amount: 1, unit: "tbsp" },
      { id: "0008", name: "bell pepper", amount: 2, unit: "piece" }
    ],
    steps: [
      { id: "s1", title: "Heat curry paste", content: "Heat {0001} in a large pan over medium heat for 2 minutes until fragrant.", timerSeconds: 120 },
      { id: "s2", title: "Add coconut milk", content: "Pour in half of {0002} and stir well to combine with the paste.", timerSeconds: null },
      { id: "s3", title: "Cook chicken", content: "Add {0003} cut into pieces and cook for 10 minutes.", timerSeconds: 600 },
      { id: "s4", title: "Add vegetables", content: "Add {0004}, {0008}, remaining {0002}, {0006}, and {0007}. Simmer for 10 minutes.", timerSeconds: 600 },
      { id: "s5", title: "Finish", content: "Stir in {0005} and serve with jasmine rice.", timerSeconds: null }
    ],
    ratings: [4.7, 4.8, 4.6, 5],
    reviews: [
      { user: "Sarah", rating: 5, comment: "Authentic flavors! Just like in Thailand.", date: "2024-02-01" }
    ],
    tags: ["dinner", "spicy", "thai", "asian"]
  },
  {
    id: 3,
    title: "Chocolate Lava Cake",
    category: "Dessert",
    difficulty: "Hard",
    prepTime: 15,
    cookTime: 12,
    baseServings: 4,
    image: "🍫",
    description: "Decadent molten chocolate cake with a gooey center",
    ingredients: [
      { id: "0001", name: "dark chocolate", amount: 200, unit: "g" },
      { id: "0002", name: "butter", amount: 100, unit: "g" },
      { id: "0003", name: "eggs", amount: 4, unit: "piece" },
      { id: "0004", name: "egg yolks", amount: 4, unit: "piece" },
      { id: "0005", name: "sugar", amount: 100, unit: "g" },
      { id: "0006", name: "all-purpose flour", amount: 50, unit: "g" },
      { id: "0007", name: "vanilla extract", amount: 1, unit: "tsp" }
    ],
    steps: [
      { id: "s1", title: "Preheat oven", content: "Preheat oven to 425°F (220°C). Butter and flour 4 ramekins.", timerSeconds: 600 },
      { id: "s2", title: "Melt chocolate", content: "Melt {0001} and {0002} together in a double boiler or microwave.", timerSeconds: 180 },
      { id: "s3", title: "Beat eggs", content: "Beat {0003}, {0004}, and {0005} until thick and pale, about 5 minutes.", timerSeconds: 300 },
      { id: "s4", title: "Combine", content: "Fold chocolate mixture into eggs, then gently fold in {0006} and {0007}.", timerSeconds: null },
      { id: "s5", title: "Bake", content: "Divide batter among ramekins and bake for 12-14 minutes until edges are set but center jiggles.", timerSeconds: 780 },
      { id: "s6", title: "Serve", content: "Let cool for 1 minute, then invert onto plates. Serve immediately with ice cream.", timerSeconds: 60 }
    ],
    ratings: [5, 4.9, 5, 4.8, 5],
    reviews: [
      { user: "Emma", rating: 5, comment: "Restaurant quality! The center was perfectly molten.", date: "2024-01-28" },
      { user: "David", rating: 4.8, comment: "Amazing! Just need to time it perfectly.", date: "2024-02-05" }
    ],
    tags: ["dessert", "chocolate", "romantic"]
  },
  {
    id: 4,
    title: "Mediterranean Quinoa Bowl",
    category: "Healthy",
    difficulty: "Easy",
    prepTime: 10,
    cookTime: 20,
    baseServings: 4,
    image: "🥗",
    description: "Nutritious bowl with quinoa, fresh vegetables, and tahini dressing",
    ingredients: [
      { id: "0001", name: "quinoa", amount: 200, unit: "g" },
      { id: "0002", name: "cherry tomatoes", amount: 300, unit: "g" },
      { id: "0003", name: "cucumber", amount: 2, unit: "piece" },
      { id: "0004", name: "chickpeas", amount: 400, unit: "g" },
      { id: "0005", name: "feta cheese", amount: 150, unit: "g" },
      { id: "0006", name: "tahini", amount: 4, unit: "tbsp" },
      { id: "0007", name: "lemon juice", amount: 3, unit: "tbsp" },
      { id: "0008", name: "olive oil", amount: 2, unit: "tbsp" },
      { id: "0009", name: "fresh parsley", amount: 20, unit: "g" }
    ],
    steps: [
      { id: "s1", title: "Cook quinoa", content: "Rinse {0001} and cook in 400ml water for 15 minutes, then fluff.", timerSeconds: 900 },
      { id: "s2", title: "Prepare vegetables", content: "Halve {0002}, dice {0003}, and drain {0004}.", timerSeconds: null },
      { id: "s3", title: "Make dressing", content: "Whisk {0006}, {0007}, {0008}, and 2 tbsp water until smooth.", timerSeconds: null },
      { id: "s4", title: "Assemble bowls", content: "Divide quinoa among bowls, top with vegetables, {0004}, and crumbled {0005}.", timerSeconds: null },
      { id: "s5", title: "Finish", content: "Drizzle with dressing and garnish with {0009}.", timerSeconds: null }
    ],
    ratings: [4.5, 4.7, 4.6, 4.8],
    reviews: [
      { user: "Lisa", rating: 4.7, comment: "Perfect healthy lunch! Very filling.", date: "2024-02-10" }
    ],
    tags: ["lunch", "healthy", "vegan-option", "mediterranean"]
  },
  {
    id: 5,
    title: "Beef Tacos",
    category: "Mexican",
    difficulty: "Easy",
    prepTime: 10,
    cookTime: 15,
    baseServings: 4,
    image: "🌮",
    description: "Flavorful seasoned beef tacos with fresh toppings",
    ingredients: [
      { id: "0001", name: "ground beef", amount: 500, unit: "g" },
      { id: "0002", name: "taco seasoning", amount: 3, unit: "tbsp" },
      { id: "0003", name: "taco shells", amount: 12, unit: "piece" },
      { id: "0004", name: "lettuce", amount: 200, unit: "g" },
      { id: "0005", name: "tomatoes", amount: 3, unit: "piece" },
      { id: "0006", name: "cheddar cheese", amount: 200, unit: "g" },
      { id: "0007", name: "sour cream", amount: 150, unit: "ml" }
    ],
    steps: [
      { id: "s1", title: "Cook beef", content: "Brown {0001} in a large skillet over medium-high heat for 5-7 minutes.", timerSeconds: 420 },
      { id: "s2", title: "Season", content: "Drain fat, add {0002} and 1/2 cup water. Simmer for 5 minutes.", timerSeconds: 300 },
      { id: "s3", title: "Prep toppings", content: "Shred {0004}, dice {0005}, and grate {0006}.", timerSeconds: null },
      { id: "s4", title: "Warm shells", content: "Heat {0003} according to package directions.", timerSeconds: 180 },
      { id: "s5", title: "Assemble", content: "Fill shells with beef and your choice of toppings. Finish with {0007}.", timerSeconds: null }
    ],
    ratings: [4.6, 4.5, 4.7],
    reviews: [],
    tags: ["dinner", "mexican", "family-friendly"]
  }
];

const RecipeApp = () => {
  const [recipes] = useState(INITIAL_RECIPES);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [view, setView] = useState('browse'); // browse, recipe, meal-plan, shopping
  const [servings, setServings] = useState(4);
  const [favorites, setFavorites] = useState(new Set());
  const [mealPlan, setMealPlan] = useState({});
  const [shoppingList, setShoppingList] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterDifficulty, setFilterDifficulty] = useState('all');

  // Calculate average rating
  const getAvgRating = (ratings) => {
    if (!ratings || ratings.length === 0) return 0;
    return (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1);
  };

  // Toggle favorite
  const toggleFavorite = (recipeId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(recipeId)) {
      newFavorites.delete(recipeId);
    } else {
      newFavorites.add(recipeId);
    }
    setFavorites(newFavorites);
  };

  // Add to meal plan
  const addToMealPlan = (recipe, day, meal) => {
    setMealPlan({
      ...mealPlan,
      [`${day}-${meal}`]: recipe
    });
  };

  // Generate shopping list from meal plan
  const generateShoppingList = () => {
    const items = {};
    Object.values(mealPlan).forEach(recipe => {
      if (recipe && recipe.ingredients) {
        recipe.ingredients.forEach(ing => {
          const key = `${ing.name}-${ing.unit}`;
          if (items[key]) {
            items[key].amount += ing.amount;
          } else {
            items[key] = { ...ing, checked: false };
          }
        });
      }
    });
    setShoppingList(Object.values(items));
    setView('shopping');
  };

  // Filter recipes
  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipe.tags.some(tag => tag.includes(searchTerm.toLowerCase()));
    const matchesCategory = filterCategory === 'all' || recipe.category === filterCategory;
    const matchesDifficulty = filterDifficulty === 'all' || recipe.difficulty === filterDifficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const categories = ['all', ...new Set(recipes.map(r => r.category))];
  const difficulties = ['all', 'Easy', 'Medium', 'Hard'];

  // Open recipe with scaled servings
  const openRecipe = (recipe) => {
    setSelectedRecipe(recipe);
    setServings(recipe.baseServings);
    setView('recipe');
  };

  // Scale ingredient amount
  const scaleAmount = (amount) => {
    if (!selectedRecipe) return amount;
    return (amount * servings / selectedRecipe.baseServings).toFixed(1);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fdfbf7 0%, #fef5e7 50%, #fff8f0 100%)',
      fontFamily: '"Crimson Pro", "Georgia", serif',
      color: '#2c1810'
    }}>
      {/* Header */}
      <header style={{
        background: 'linear-gradient(90deg, #8b4513 0%, #a0522d 100%)',
        padding: '2rem 2rem 1.5rem',
        boxShadow: '0 4px 20px rgba(139, 69, 19, 0.3)',
        borderBottom: '3px solid #6b3410'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <ChefHat size={48} color="#ffd700" strokeWidth={2.5} />
            <div>
              <h1 style={{
                margin: 0,
                fontSize: '2.8rem',
                fontWeight: 700,
                color: '#fff',
                letterSpacing: '-0.02em',
                textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
              }}>
                Flavor Vault
              </h1>
              <p style={{ margin: '0.25rem 0 0', color: '#ffd700', fontSize: '1.1rem', fontStyle: 'italic' }}>
                Your personal recipe collection
              </p>
            </div>
          </div>
          
          <nav style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {[
              { id: 'browse', icon: Search, label: 'Browse Recipes' },
              { id: 'meal-plan', icon: Calendar, label: 'Meal Planner' },
              { id: 'shopping', icon: ShoppingCart, label: 'Shopping List' }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1.5rem',
                  background: view === item.id ? '#fff' : 'rgba(255,255,255,0.15)',
                  color: view === item.id ? '#8b4513' : '#fff',
                  border: 'none',
                  borderRadius: '25px',
                  fontSize: '1rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: view === item.id ? '0 4px 12px rgba(0,0,0,0.2)' : 'none',
                  fontFamily: 'inherit'
                }}
                onMouseEnter={(e) => {
                  if (view !== item.id) {
                    e.target.style.background = 'rgba(255,255,255,0.25)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (view !== item.id) {
                    e.target.style.background = 'rgba(255,255,255,0.15)';
                  }
                }}
              >
                <item.icon size={20} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem' }}>
        {/* Browse Recipes View */}
        {view === 'browse' && (
          <div>
            {/* Search and Filters */}
            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '20px',
              marginBottom: '2rem',
              boxShadow: '0 8px 24px rgba(139, 69, 19, 0.12)'
            }}>
              <div style={{ marginBottom: '1.5rem', position: 'relative' }}>
                <Search size={24} color="#8b4513" style={{
                  position: 'absolute',
                  left: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)'
                }} />
                <input
                  type="text"
                  placeholder="Search recipes, ingredients, tags..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '1rem 1rem 1rem 3.5rem',
                    fontSize: '1.1rem',
                    border: '2px solid #d4a574',
                    borderRadius: '15px',
                    fontFamily: 'inherit',
                    outline: 'none',
                    transition: 'border-color 0.3s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#8b4513'}
                  onBlur={(e) => e.target.style.borderColor = '#d4a574'}
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <Filter size={20} color="#8b4513" />
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  style={{
                    padding: '0.75rem 1rem',
                    fontSize: '1rem',
                    border: '2px solid #d4a574',
                    borderRadius: '10px',
                    background: 'white',
                    fontFamily: 'inherit',
                    cursor: 'pointer'
                  }}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat}</option>
                  ))}
                </select>

                <select
                  value={filterDifficulty}
                  onChange={(e) => setFilterDifficulty(e.target.value)}
                  style={{
                    padding: '0.75rem 1rem',
                    fontSize: '1rem',
                    border: '2px solid #d4a574',
                    borderRadius: '10px',
                    background: 'white',
                    fontFamily: 'inherit',
                    cursor: 'pointer'
                  }}
                >
                  {difficulties.map(diff => (
                    <option key={diff} value={diff}>{diff === 'all' ? 'All Difficulties' : diff}</option>
                  ))}
                </select>

                <span style={{ marginLeft: 'auto', color: '#8b4513', fontWeight: 600 }}>
                  {filteredRecipes.length} recipe{filteredRecipes.length !== 1 ? 's' : ''} found
                </span>
              </div>
            </div>

            {/* Recipe Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
              gap: '2rem'
            }}>
              {filteredRecipes.map(recipe => (
                <div
                  key={recipe.id}
                  style={{
                    background: 'white',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    boxShadow: '0 8px 24px rgba(139, 69, 19, 0.12)',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    position: 'relative'
                  }}
                  onClick={() => openRecipe(recipe)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.boxShadow = '0 16px 32px rgba(139, 69, 19, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(139, 69, 19, 0.12)';
                  }}
                >
                  <div style={{
                    fontSize: '5rem',
                    textAlign: 'center',
                    padding: '2rem',
                    background: 'linear-gradient(135deg, #fef5e7, #fff8f0)',
                    borderBottom: '3px solid #d4a574'
                  }}>
                    {recipe.image}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(recipe.id);
                    }}
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      background: 'white',
                      border: 'none',
                      borderRadius: '50%',
                      width: '3rem',
                      height: '3rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                      transition: 'transform 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    <Heart
                      size={24}
                      fill={favorites.has(recipe.id) ? '#dc143c' : 'none'}
                      color={favorites.has(recipe.id) ? '#dc143c' : '#8b4513'}
                    />
                  </button>

                  <div style={{ padding: '1.5rem' }}>
                    <h3 style={{
                      margin: '0 0 0.5rem',
                      fontSize: '1.6rem',
                      color: '#2c1810',
                      fontWeight: 700
                    }}>
                      {recipe.title}
                    </h3>

                    <p style={{
                      margin: '0 0 1rem',
                      color: '#6b5446',
                      fontSize: '1rem',
                      lineHeight: 1.5
                    }}>
                      {recipe.description}
                    </p>

                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                      <span style={{
                        padding: '0.4rem 0.8rem',
                        background: '#ffd700',
                        color: '#2c1810',
                        borderRadius: '20px',
                        fontSize: '0.85rem',
                        fontWeight: 600
                      }}>
                        {recipe.category}
                      </span>
                      <span style={{
                        padding: '0.4rem 0.8rem',
                        background: recipe.difficulty === 'Easy' ? '#90ee90' : recipe.difficulty === 'Medium' ? '#ffd700' : '#ff6b6b',
                        color: '#2c1810',
                        borderRadius: '20px',
                        fontSize: '0.85rem',
                        fontWeight: 600
                      }}>
                        {recipe.difficulty}
                      </span>
                    </div>

                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      paddingTop: '1rem',
                      borderTop: '2px solid #f0e6d6'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Clock size={18} color="#8b4513" />
                        <span style={{ fontSize: '0.95rem', color: '#6b5446' }}>
                          {recipe.prepTime + recipe.cookTime} min
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Users size={18} color="#8b4513" />
                        <span style={{ fontSize: '0.95rem', color: '#6b5446' }}>
                          {recipe.baseServings} servings
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Star size={18} fill="#ffd700" color="#ffd700" />
                        <span style={{ fontSize: '0.95rem', fontWeight: 600, color: '#8b4513' }}>
                          {getAvgRating(recipe.ratings)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recipe Detail View */}
        {view === 'recipe' && selectedRecipe && (
          <div>
            <button
              onClick={() => setView('browse')}
              style={{
                marginBottom: '2rem',
                padding: '0.75rem 1.5rem',
                background: '#8b4513',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '1rem',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit'
              }}
            >
              ← Back to Recipes
            </button>

            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '3rem',
              boxShadow: '0 8px 24px rgba(139, 69, 19, 0.12)'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{ fontSize: '6rem', marginBottom: '1rem' }}>{selectedRecipe.image}</div>
                <h2 style={{
                  margin: '0 0 1rem',
                  fontSize: '2.5rem',
                  color: '#2c1810',
                  fontWeight: 700
                }}>
                  {selectedRecipe.title}
                </h2>
                <p style={{ fontSize: '1.2rem', color: '#6b5446', margin: '0 0 1.5rem' }}>
                  {selectedRecipe.description}
                </p>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ color: '#8b4513', fontWeight: 600, marginBottom: '0.25rem' }}>Prep Time</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{selectedRecipe.prepTime} min</div>
                  </div>
                  <div>
                    <div style={{ color: '#8b4513', fontWeight: 600, marginBottom: '0.25rem' }}>Cook Time</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{selectedRecipe.cookTime} min</div>
                  </div>
                  <div>
                    <div style={{ color: '#8b4513', fontWeight: 600, marginBottom: '0.25rem' }}>Rating</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#ffd700' }}>
                      ★ {getAvgRating(selectedRecipe.ratings)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Servings Scaler */}
              <div style={{
                background: 'linear-gradient(135deg, #fef5e7, #fff8f0)',
                padding: '1.5rem',
                borderRadius: '15px',
                marginBottom: '2rem',
                border: '2px solid #d4a574'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '1.5rem'
                }}>
                  <Users size={24} color="#8b4513" />
                  <span style={{ fontSize: '1.2rem', fontWeight: 600, color: '#8b4513' }}>
                    Servings:
                  </span>
                  <button
                    onClick={() => setServings(Math.max(1, servings - 1))}
                    style={{
                      width: '3rem',
                      height: '3rem',
                      borderRadius: '50%',
                      border: '2px solid #8b4513',
                      background: 'white',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.background = '#8b4513'}
                    onMouseLeave={(e) => e.target.style.background = 'white'}
                  >
                    <Minus size={20} color="#8b4513" />
                  </button>
                  <span style={{ fontSize: '2rem', fontWeight: 700, minWidth: '3rem', textAlign: 'center' }}>
                    {servings}
                  </span>
                  <button
                    onClick={() => setServings(servings + 1)}
                    style={{
                      width: '3rem',
                      height: '3rem',
                      borderRadius: '50%',
                      border: '2px solid #8b4513',
                      background: 'white',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.background = '#8b4513'}
                    onMouseLeave={(e) => e.target.style.background = 'white'}
                  >
                    <Plus size={20} color="#8b4513" />
                  </button>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
                {/* Ingredients */}
                <div>
                  <h3 style={{
                    fontSize: '1.8rem',
                    color: '#8b4513',
                    marginBottom: '1.5rem',
                    borderBottom: '3px solid #d4a574',
                    paddingBottom: '0.5rem'
                  }}>
                    Ingredients
                  </h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {selectedRecipe.ingredients.map(ing => (
                      <li key={ing.id} style={{
                        padding: '0.75rem',
                        marginBottom: '0.5rem',
                        background: '#fef5e7',
                        borderRadius: '10px',
                        fontSize: '1.1rem'
                      }}>
                        <strong>{scaleAmount(ing.amount)} {ing.unit}</strong> {ing.name}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Steps */}
                <div>
                  <h3 style={{
                    fontSize: '1.8rem',
                    color: '#8b4513',
                    marginBottom: '1.5rem',
                    borderBottom: '3px solid #d4a574',
                    paddingBottom: '0.5rem'
                  }}>
                    Instructions
                  </h3>
                  <ol style={{ padding: '0 0 0 1.5rem', margin: 0 }}>
                    {selectedRecipe.steps.map((step) => (
                      <li key={step.id} style={{
                        marginBottom: '1.5rem',
                        fontSize: '1.05rem',
                        lineHeight: 1.6
                      }}>
                        <strong style={{ color: '#8b4513', fontSize: '1.1rem' }}>{step.title}</strong>
                        <p style={{ margin: '0.5rem 0 0', color: '#2c1810' }}>
                          {step.content.replace(/\{(\d+)\}/g, (match, id) => {
                            const ing = selectedRecipe.ingredients.find(i => i.id === id);
                            return ing ? `${scaleAmount(ing.amount)} ${ing.unit} ${ing.name}` : match;
                          })}
                        </p>
                        {step.timerSeconds && (
                          <div style={{
                            marginTop: '0.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            color: '#8b4513',
                            fontSize: '0.95rem'
                          }}>
                            <Clock size={16} />
                            <span>{Math.floor(step.timerSeconds / 60)} min</span>
                          </div>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Reviews */}
              {selectedRecipe.reviews && selectedRecipe.reviews.length > 0 && (
                <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '3px solid #d4a574' }}>
                  <h3 style={{ fontSize: '1.8rem', color: '#8b4513', marginBottom: '1.5rem' }}>
                    Reviews ({selectedRecipe.reviews.length})
                  </h3>
                  {selectedRecipe.reviews.map((review, idx) => (
                    <div key={idx} style={{
                      background: '#fef5e7',
                      padding: '1.5rem',
                      borderRadius: '15px',
                      marginBottom: '1rem'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <strong style={{ fontSize: '1.1rem' }}>{review.user}</strong>
                        <div style={{ display: 'flex', gap: '0.25rem' }}>
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={16}
                              fill={i < review.rating ? '#ffd700' : 'none'}
                              color="#ffd700"
                            />
                          ))}
                        </div>
                      </div>
                      <p style={{ margin: 0, color: '#2c1810', fontSize: '1rem' }}>{review.comment}</p>
                      <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: '#8b4513' }}>
                        {new Date(review.date).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Meal Planner View */}
        {view === 'meal-plan' && (
          <div>
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '2rem',
              marginBottom: '2rem',
              boxShadow: '0 8px 24px rgba(139, 69, 19, 0.12)'
            }}>
              <h2 style={{ margin: '0 0 1.5rem', fontSize: '2rem', color: '#8b4513' }}>
                Weekly Meal Planner
              </h2>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0.5rem' }}>
                  <thead>
                    <tr>
                      <th style={{ padding: '1rem', textAlign: 'left' }}></th>
                      {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                        <th key={day} style={{
                          padding: '1rem',
                          background: '#8b4513',
                          color: 'white',
                          borderRadius: '10px 10px 0 0',
                          fontSize: '1.1rem'
                        }}>
                          {day}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {['Breakfast', 'Lunch', 'Dinner'].map(meal => (
                      <tr key={meal}>
                        <td style={{
                          padding: '1rem',
                          fontWeight: 700,
                          fontSize: '1.1rem',
                          color: '#8b4513'
                        }}>
                          {meal}
                        </td>
                        {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => {
                          const key = `${day}-${meal}`;
                          const planned = mealPlan[key];
                          return (
                            <td key={day} style={{
                              padding: '0.5rem',
                              background: '#fef5e7',
                              borderRadius: '10px',
                              minWidth: '150px'
                            }}>
                              {planned ? (
                                <div style={{
                                  background: 'white',
                                  padding: '0.75rem',
                                  borderRadius: '8px',
                                  fontSize: '0.9rem',
                                  position: 'relative'
                                }}>
                                  <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{planned.image}</div>
                                  <strong>{planned.title}</strong>
                                  <button
                                    onClick={() => {
                                      const newPlan = { ...mealPlan };
                                      delete newPlan[key];
                                      setMealPlan(newPlan);
                                    }}
                                    style={{
                                      position: 'absolute',
                                      top: '0.25rem',
                                      right: '0.25rem',
                                      background: 'none',
                                      border: 'none',
                                      cursor: 'pointer',
                                      padding: '0.25rem'
                                    }}
                                  >
                                    <Trash2 size={14} color="#dc143c" />
                                  </button>
                                </div>
                              ) : (
                                <select
                                  onChange={(e) => {
                                    if (e.target.value) {
                                      const recipe = recipes.find(r => r.id === parseInt(e.target.value));
                                      addToMealPlan(recipe, day, meal);
                                    }
                                  }}
                                  style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    border: '2px dashed #d4a574',
                                    borderRadius: '8px',
                                    background: 'white',
                                    cursor: 'pointer',
                                    fontFamily: 'inherit',
                                    fontSize: '0.9rem'
                                  }}
                                >
                                  <option value="">+ Add Recipe</option>
                                  {recipes.map(r => (
                                    <option key={r.id} value={r.id}>{r.title}</option>
                                  ))}
                                </select>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button
                onClick={generateShoppingList}
                disabled={Object.keys(mealPlan).length === 0}
                style={{
                  marginTop: '2rem',
                  padding: '1rem 2rem',
                  background: Object.keys(mealPlan).length > 0 ? '#8b4513' : '#ccc',
                  color: 'white',
                  border: 'none',
                  borderRadius: '15px',
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  cursor: Object.keys(mealPlan).length > 0 ? 'pointer' : 'not-allowed',
                  fontFamily: 'inherit',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <ShoppingCart size={20} />
                Generate Shopping List
              </button>
            </div>
          </div>
        )}

        {/* Shopping List View */}
        {view === 'shopping' && (
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '2rem',
            boxShadow: '0 8px 24px rgba(139, 69, 19, 0.12)'
          }}>
            <h2 style={{ margin: '0 0 1.5rem', fontSize: '2rem', color: '#8b4513' }}>
              Shopping List
            </h2>

            {shoppingList.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#6b5446' }}>
                <ShoppingCart size={64} color="#d4a574" style={{ marginBottom: '1rem' }} />
                <p style={{ fontSize: '1.2rem' }}>Your shopping list is empty.</p>
                <p>Add recipes to your meal plan to generate a shopping list.</p>
              </div>
            ) : (
              <>
                <div style={{ marginBottom: '1rem', color: '#6b5446' }}>
                  {shoppingList.filter(item => item.checked).length} of {shoppingList.length} items checked
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {shoppingList.map((item, idx) => (
                    <li key={idx} style={{
                      padding: '1rem',
                      marginBottom: '0.5rem',
                      background: item.checked ? '#e8f5e9' : '#fef5e7',
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      transition: 'all 0.3s'
                    }}>
                      <button
                        onClick={() => {
                          const newList = [...shoppingList];
                          newList[idx].checked = !newList[idx].checked;
                          setShoppingList(newList);
                        }}
                        style={{
                          width: '2rem',
                          height: '2rem',
                          borderRadius: '50%',
                          border: '2px solid #8b4513',
                          background: item.checked ? '#8b4513' : 'white',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}
                      >
                        {item.checked && <Check size={16} color="white" />}
                      </button>
                      <span style={{
                        fontSize: '1.1rem',
                        textDecoration: item.checked ? 'line-through' : 'none',
                        color: item.checked ? '#6b5446' : '#2c1810'
                      }}>
                        <strong>{item.amount.toFixed(1)} {item.unit}</strong> {item.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeApp;
