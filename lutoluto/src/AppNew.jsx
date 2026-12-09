import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./components/AppLayoutNew";
import RequireAuth from "./components/RequireAuth";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CategoryIndex from "./pages/CategoryIndex";
import CategoryView from "./pages/CategoryView";
import AddCategory from "./pages/AddCategory";
import CategoryManagement from "./pages/CategoryManagement";
import RecipeView from "./pages/RecipeView";
import MyRecipes from "./pages/MyRecipes";
import AddRecipe from "./pages/AddRecipe";
import IngredientIndex from "./pages/IngredientIndex";
import IngredientRecipeView from "./pages/IngredientRecipeView";
import AddIngredient from "./pages/AddIngredient";
import IngredientManagement from "./pages/IngredientManagement";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route element={<RequireAuth />}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<CategoryIndex />} />
          <Route path="/categories/new" element={<AddCategory />} />
          <Route path="/categories/manage" element={<CategoryManagement />} />
          <Route path="/categories/:id" element={<CategoryView />} />
          <Route path="/ingredients" element={<IngredientIndex />} />
          <Route path="/ingredients/new" element={<AddIngredient />} />
          <Route path="/ingredients/manage" element={<IngredientManagement />} />
          <Route path="/ingredients/recipes" element={<IngredientRecipeView />} />
          <Route path="/recipes/:id/edit" element={<AddRecipe />} />
          <Route path="/recipes/:id" element={<RecipeView />} />
          <Route path="/my-recipes" element={<MyRecipes />} />
          <Route path="/recipes/new" element={<AddRecipe />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
