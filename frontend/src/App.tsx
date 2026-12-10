import { Route, Routes } from 'react-router-dom'

import Layout from './components/Layout/Layout'
import MealPlanProvider from './context/MealPlanProvider'
import CalendarPage from './pages/CalendarPage/CalendarPage'
import HomePage from './pages/HomePage/HomePage'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'
import RecipeDetailPage from './pages/RecipeDetailPage/RecipeDetailPage'
import RecipesPage from './pages/RecipesPage/RecipesPage'
import ShoppingPage from './pages/ShoppingPage/ShoppingPage'

export default function App() {
  return (
    <MealPlanProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="recipes" element={<RecipesPage />} />
          <Route path="recipes/:id" element={<RecipeDetailPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="shopping" element={<ShoppingPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </MealPlanProvider>
  )
}
