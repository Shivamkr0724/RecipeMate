import { useState , useEffect , useRef} from "react";
import ReactMarkdown from "react-markdown"

export const Main = () => {
  const [ingredient, setIngredient] = useState("");
  const [meals, setMeals] = useState([]);
  const [selectedMeal, setSelectedMeal] = useState(null);

   const recipeRef = useRef(null);

  // handle input submit
  const handleSubmit = (formData) => {
    const currentIngredient = formData.get("ingredient");
    setIngredient(currentIngredient);
  };

  // fetch meals by ingredient
  const fetchMeals = async () => {
    if (!ingredient.trim()) return;
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
    );
    const data = await res.json();
    setMeals(data.meals || []);
    setSelectedMeal(null); // clear old recipe
  };

  // fetch recipe details for a meal
  const fetchRecipe = async (mealId) => {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
    );
    const data = await res.json();
    setSelectedMeal(data.meals[0]); // only one meal comes back
  };

    useEffect(() => {
    if (selectedMeal && recipeRef.current) {
      recipeRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [selectedMeal]);


   const mealsData = meals.map((meal) => ({
    key: meal.idMeal,
    imgSrc: meal.strMealThumb,
    alt: meal.strMeal,
    title: meal.strMeal,
  }));


  return (
    <main>
      {/* Input form */}
      <div className="recipe">
        <form className="search-box" action={handleSubmit}>
        <input type="text" name="ingredient" placeholder="Enter ingredient..." />
        <button type="submit">Add Ingredient</button>
      </form>
      
        <ul>{ingredient}</ul>
        <div className="ready">
                    <h3>Ready for a recipe?</h3>
                    <p>Add one ingredient to generate recipes.</p>
                </div>
      <button onClick={fetchMeals}>Generate</button>
      </div>
      
     

      {/* Meals list */}
     <div className="container">
        {mealsData.map((meal) => (
          <div key={meal.key}>
            <img className="food-image" src={meal.imgSrc} alt={meal.alt} />
            <h2>{meal.title}</h2>
            <button className="btn" onClick={() => fetchRecipe(meal.key)}>View Recipe</button>
          </div>
        ))}
      </div>

      {/* Recipe details */}
      {selectedMeal && (
        <div ref={recipeRef} className="hero">
          <h1>{selectedMeal.strMeal}</h1>
          <div className="recipe-section">
            <div> <img src={selectedMeal.strMealThumb} alt={selectedMeal.strMeal} width={300} /></div>
          <div>
              <h3>Category: {selectedMeal.strCategory}</h3>
          <h3>Area: {selectedMeal.strArea}</h3>
          <p><b>Instructions:</b></p>
          <ul className="instruction">
              <ReactMarkdown>{selectedMeal.strInstructions}</ReactMarkdown>
          </ul>
          </div> 
             </div>
        </div>
      )}
    </main>
  );
};
