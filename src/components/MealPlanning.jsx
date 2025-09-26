import React, { useState } from 'react'
import { ChefHat, Plus, ShoppingCart, Wand2, Calendar, Users, Clock, Star } from 'lucide-react'
import Card from './ui/Card'
import { useApp } from '../App'

const MealPlanning = () => {
  const { user } = useApp()
  const [selectedWeek, setSelectedWeek] = useState(new Date())
  const [generatingPlan, setGeneratingPlan] = useState(false)
  const [currentMealPlan, setCurrentMealPlan] = useState({
    monday: { breakfast: 'Overnight Oats', lunch: 'Turkey Wrap', dinner: 'Grilled Salmon' },
    tuesday: { breakfast: 'Smoothie Bowl', lunch: 'Quinoa Salad', dinner: 'Chicken Stir-fry' },
    wednesday: { breakfast: 'Avocado Toast', lunch: 'Soup & Sandwich', dinner: 'Pasta Primavera' },
    thursday: { breakfast: 'Greek Yogurt', lunch: 'Buddha Bowl', dinner: 'Tacos' },
    friday: { breakfast: 'Pancakes', lunch: 'Leftover Tacos', dinner: 'Pizza Night' },
    saturday: { breakfast: 'Eggs Benedict', lunch: 'Grilled Cheese', dinner: 'BBQ Ribs' },
    sunday: { breakfast: 'French Toast', lunch: 'Caesar Salad', dinner: 'Roast Chicken' }
  })

  const [groceryList, setGroceryList] = useState([
    { item: 'Salmon fillets', category: 'Protein', checked: false },
    { item: 'Quinoa', category: 'Grains', checked: false },
    { item: 'Avocados', category: 'Produce', checked: true },
    { item: 'Greek yogurt', category: 'Dairy', checked: false },
    { item: 'Bell peppers', category: 'Produce', checked: false },
    { item: 'Chicken breast', category: 'Protein', checked: false },
    { item: 'Pasta', category: 'Grains', checked: false },
    { item: 'Eggs', category: 'Dairy', checked: false }
  ])

  const familyPreferences = user.familyMembers.map(member => ({
    name: member.name,
    dietary: member.dietaryPreferences,
    allergies: member.allergies
  }))

  const generateMealPlan = async () => {
    setGeneratingPlan(true)
    // Simulate AI meal plan generation
    setTimeout(() => {
      const newPlan = {
        monday: { breakfast: 'Chia Pudding', lunch: 'Mediterranean Bowl', dinner: 'Herb-crusted Cod' },
        tuesday: { breakfast: 'Green Smoothie', lunch: 'Lentil Soup', dinner: 'Veggie Burgers' },
        wednesday: { breakfast: 'Oatmeal Parfait', lunch: 'Caprese Salad', dinner: 'Stuffed Peppers' },
        thursday: { breakfast: 'Acai Bowl', lunch: 'Poke Bowl', dinner: 'Lamb Chops' },
        friday: { breakfast: 'Breakfast Burrito', lunch: 'Thai Curry', dinner: 'Fish Tacos' },
        saturday: { breakfast: 'Waffles', lunch: 'BLT Sandwich', dinner: 'Beef Stew' },
        sunday: { breakfast: 'Eggs Florentine', lunch: 'Garden Salad', dinner: 'Honey Glazed Ham' }
      }
      setCurrentMealPlan(newPlan)
      setGeneratingPlan(false)
    }, 2000)
  }

  const toggleGroceryItem = (index) => {
    const newList = [...groceryList]
    newList[index].checked = !newList[index].checked
    setGroceryList(newList)
  }

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  const meals = ['breakfast', 'lunch', 'dinner']

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-textPrimary mb-2">Meal Planning</h1>
          <p className="text-textSecondary">Plan nutritious meals that everyone will love</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 mt-4 lg:mt-0">
          <button
            onClick={generateMealPlan}
            disabled={generatingPlan}
            className="flex items-center justify-center px-4 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors disabled:opacity-50"
          >
            <Wand2 className="w-4 h-4 mr-2" />
            {generatingPlan ? 'Generating...' : 'AI Meal Plan'}
          </button>
          <button className="flex items-center justify-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors">
            <ShoppingCart className="w-4 h-4 mr-2" />
            Send to Store
          </button>
        </div>
      </div>

      {/* Family Preferences */}
      <Card className="mb-6">
        <h3 className="font-semibold text-textPrimary mb-4 flex items-center">
          <Users className="w-5 h-5 mr-2" />
          Family Preferences
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {familyPreferences.map((member, index) => (
            <div key={index} className="p-3 bg-gray-50 rounded-md">
              <div className="font-medium text-textPrimary">{member.name}</div>
              {member.dietary.length > 0 && (
                <div className="text-xs text-green-600 mt-1">
                  Prefers: {member.dietary.join(', ')}
                </div>
              )}
              {member.allergies.length > 0 && (
                <div className="text-xs text-red-600 mt-1">
                  Allergic to: {member.allergies.join(', ')}
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Meal Plan */}
        <div className="xl:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-textPrimary flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                This Week's Meal Plan
              </h3>
              <div className="text-sm text-textSecondary">
                Week of {selectedWeek.toLocaleDateString()}
              </div>
            </div>

            {generatingPlan ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                  <p className="text-textSecondary">Generating personalized meal plan...</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {days.map((day, dayIndex) => {
                  const dayKey = day.toLowerCase()
                  return (
                    <div key={day} className="border border-gray-200 rounded-md p-4">
                      <h4 className="font-medium text-textPrimary mb-3">{day}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {meals.map((meal) => (
                          <div key={meal} className="bg-gray-50 rounded-md p-3">
                            <div className="text-xs font-medium text-textSecondary uppercase mb-1">
                              {meal}
                            </div>
                            <div className="text-sm text-textPrimary">
                              {currentMealPlan[dayKey]?.[meal] || 'Not planned'}
                            </div>
                            <button className="text-xs text-primary hover:text-primary/80 mt-1">
                              Edit
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </Card>
        </div>

        {/* Grocery List */}
        <div>
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-textPrimary flex items-center">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Grocery List
              </h3>
              <button className="text-primary hover:text-primary/80 text-sm font-medium">
                Add Item
              </button>
            </div>

            <div className="space-y-2 mb-4">
              {groceryList.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-50"
                >
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => toggleGroceryItem(index)}
                    className="rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <div className="flex-1">
                    <div className={`text-sm ${item.checked ? 'line-through text-textSecondary' : 'text-textPrimary'}`}>
                      {item.item}
                    </div>
                    <div className="text-xs text-textSecondary">{item.category}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex space-x-2">
              <button className="flex-1 px-3 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors text-sm">
                Shop Online
              </button>
              <button className="flex-1 px-3 py-2 border border-gray-300 text-textPrimary rounded-md hover:bg-gray-50 transition-colors text-sm">
                Share List
              </button>
            </div>
          </Card>

          {/* Recipe Suggestions */}
          <Card className="mt-6">
            <h3 className="font-semibold text-textPrimary mb-4 flex items-center">
              <Star className="w-5 h-5 mr-2" />
              Popular Recipes
            </h3>
            <div className="space-y-3">
              {[
                { name: 'One-Pot Chicken Rice', time: '30 min', rating: 4.8 },
                { name: 'Veggie Stir-fry', time: '15 min', rating: 4.6 },
                { name: 'Baked Salmon', time: '25 min', rating: 4.9 }
              ].map((recipe, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                  <div>
                    <div className="text-sm font-medium text-textPrimary">{recipe.name}</div>
                    <div className="text-xs text-textSecondary flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {recipe.time} • ⭐ {recipe.rating}
                    </div>
                  </div>
                  <button className="text-primary hover:text-primary/80 text-sm">
                    Add
                  </button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default MealPlanning