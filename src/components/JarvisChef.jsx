import { useState } from "react";
import { askJarvisChef } from "../utils/askJarvisChef";

const JarvisChef = () => {
  const [recipeMessage, setRecipeMessage] = useState("");
  const [recipe, setRecipe] = useState("");
  const handleInputChange = (e) => {
    setRecipeMessage(e.target.value);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const resRecipee = await askJarvisChef(recipeMessage);
    setRecipe(resRecipee);
  };
  return (
    <div>
      <h1>Ask your recepie</h1>
      <form action="" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter a text"
          value={recipeMessage}
          onChange={handleInputChange}
        />
        <button>Ask</button>
      </form>
      <pre>{recipe}</pre>
    </div>
  );
};

export default JarvisChef;
