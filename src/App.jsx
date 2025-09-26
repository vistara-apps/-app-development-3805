import React, { useState, createContext, useContext } from 'react'
import { Calendar, ChefHat, Heart, Users, Menu, X, User, Settings, Bell } from 'lucide-react'
import Dashboard from './components/Dashboard'
import MealPlanning from './components/MealPlanning'
import FamilyCalendar from './components/FamilyCalendar'
import MindfulnessHub from './components/MindfulnessHub'
import Community from './components/Community'
import UserProfile from './components/UserProfile'

// Global App Context
const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [user, setUser] = useState({
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah@example.com',
    subscriptionTier: 'premium',
    familyMembers: [
      { memberId: 1, name: 'Emma', role: 'child', dietaryPreferences: ['vegetarian'], allergies: ['nuts'] },
      { memberId: 2, name: 'Jake', role: 'child', dietaryPreferences: [], allergies: [] },
      { memberId: 3, name: 'Mike', role: 'partner', dietaryPreferences: [], allergies: ['shellfish'] }
    ]
  })

  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: Menu },
    { id: 'meals', name: 'Meal Planning', icon: ChefHat },
    { id: 'calendar', name: 'Family Calendar', icon: Calendar },
    { id: 'mindfulness', name: 'Mindfulness', icon: Heart },
    { id: 'community', name: 'Community', icon: Users },
  ]

  const appContextValue = {
    user,
    setUser,
    currentView,
    setCurrentView,
    navigation
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />
      case 'meals':
        return <MealPlanning />
      case 'calendar':
        return <FamilyCalendar />
      case 'mindfulness':
        return <MindfulnessHub />
      case 'community':
        return <Community />
      case 'profile':
        return <UserProfile />
      default:
        return <Dashboard />
    }
  }

  return (
    <AppContext.Provider value={appContextValue}>
      <div className="min-h-screen bg-bg">
        {/* Mobile sidebar backdrop */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-surface shadow-card transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
          <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
              <h1 className="text-2xl font-bold text-primary">MomOS</h1>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden p-2 rounded-md text-textSecondary hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentView(item.id)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center px-4 py-3 text-left rounded-md transition-colors ${
                      currentView === item.id
                        ? 'bg-primary text-white'
                        : 'text-textSecondary hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {item.name}
                  </button>
                )
              })}
            </nav>

            {/* User section */}
            <div className="p-4 border-t border-gray-200">
              <button
                onClick={() => {
                  setCurrentView('profile')
                  setSidebarOpen(false)
                }}
                className="w-full flex items-center px-4 py-3 text-left rounded-md hover:bg-gray-100 transition-colors"
              >
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center mr-3">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-textPrimary truncate">{user.firstName}</p>
                  <p className="text-xs text-textSecondary capitalize">{user.subscriptionTier}</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="lg:pl-64">
          {/* Top bar */}
          <div className="sticky top-0 z-40 flex h-16 bg-surface shadow-sm border-b border-gray-200">
            <button
              onClick={() => setSidebarOpen(true)}
              className="px-4 border-r border-gray-200 text-textSecondary focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary lg:hidden"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex-1 flex justify-between items-center px-4 lg:px-6">
              <h2 className="text-lg font-semibold text-textPrimary capitalize">
                {currentView === 'dashboard' ? 'Welcome back, ' + user.firstName : navigation.find(n => n.id === currentView)?.name || 'Profile'}
              </h2>
              <div className="flex items-center space-x-4">
                <button className="p-2 text-textSecondary hover:text-textPrimary transition-colors">
                  <Bell className="w-5 h-5" />
                </button>
                <button className="p-2 text-textSecondary hover:text-textPrimary transition-colors">
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Page content */}
          <main className="flex-1">
            <div className="animate-fade-in">
              {renderCurrentView()}
            </div>
          </main>
        </div>
      </div>
    </AppContext.Provider>
  )
}

export default App