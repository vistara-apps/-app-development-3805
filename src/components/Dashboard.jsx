import React from 'react'
import { Calendar, ChefHat, Heart, Users, Plus, Clock, CheckCircle, ArrowRight } from 'lucide-react'
import { useApp } from '../App'
import Card from './ui/Card'

const Dashboard = () => {
  const { setCurrentView, user } = useApp()

  const todayStats = {
    upcomingEvents: 3,
    mealsPrepared: 2,
    mindfulnessMinutes: 5,
    communityInteractions: 12
  }

  const quickActions = [
    {
      title: 'Plan Tomorrow\'s Meals',
      description: 'Generate meal plan for tomorrow',
      icon: ChefHat,
      action: () => setCurrentView('meals'),
      color: 'bg-orange-500'
    },
    {
      title: 'Add Calendar Event',
      description: 'Schedule family activity',
      icon: Calendar,
      action: () => setCurrentView('calendar'),
      color: 'bg-blue-500'
    },
    {
      title: '5-Minute Mindfulness',
      description: 'Quick stress relief session',
      icon: Heart,
      action: () => setCurrentView('mindfulness'),
      color: 'bg-pink-500'
    },
    {
      title: 'Community Check-in',
      description: 'See what other moms are sharing',
      icon: Users,
      action: () => setCurrentView('community'),
      color: 'bg-green-500'
    }
  ]

  const upcomingEvents = [
    {
      time: '9:00 AM',
      title: 'Emma\'s Soccer Practice',
      location: 'Community Park'
    },
    {
      time: '2:30 PM',
      title: 'Pediatrician Appointment',
      location: 'Dr. Wilson\'s Office'
    },
    {
      time: '6:00 PM',
      title: 'Family Dinner',
      location: 'Home'
    }
  ]

  const todaysMeals = [
    {
      meal: 'Breakfast',
      dish: 'Overnight Oats with Berries',
      status: 'completed'
    },
    {
      meal: 'Lunch',
      dish: 'Turkey & Avocado Wraps',
      status: 'completed'
    },
    {
      meal: 'Dinner',
      dish: 'Grilled Salmon with Quinoa',
      status: 'planned'
    }
  ]

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto">
      {/* Welcome Section */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-6 text-white">
          <h1 className="text-2xl lg:text-3xl font-bold mb-2">Good morning, {user.firstName}! ☀️</h1>
          <p className="text-lg opacity-90">You have {todayStats.upcomingEvents} events today. Let's make it a great day!</p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="text-center">
          <Calendar className="w-8 h-8 text-primary mx-auto mb-2" />
          <div className="text-2xl font-bold text-textPrimary">{todayStats.upcomingEvents}</div>
          <div className="text-sm text-textSecondary">Events Today</div>
        </Card>
        <Card className="text-center">
          <ChefHat className="w-8 h-8 text-orange-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-textPrimary">{todayStats.mealsPrepared}/3</div>
          <div className="text-sm text-textSecondary">Meals Ready</div>
        </Card>
        <Card className="text-center">
          <Heart className="w-8 h-8 text-pink-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-textPrimary">{todayStats.mindfulnessMinutes}</div>
          <div className="text-sm text-textSecondary">Mindful Minutes</div>
        </Card>
        <Card className="text-center">
          <Users className="w-8 h-8 text-green-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-textPrimary">{todayStats.communityInteractions}</div>
          <div className="text-sm text-textSecondary">Community Likes</div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-textPrimary mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon
            return (
              <Card 
                key={index} 
                className="cursor-pointer hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1"
                onClick={action.action}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-md ${action.color} text-white`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-textPrimary mb-1">{action.title}</h3>
                    <p className="text-sm text-textSecondary">{action.description}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-textSecondary" />
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-textPrimary">Today's Schedule</h3>
            <button
              onClick={() => setCurrentView('calendar')}
              className="text-primary hover:text-primary/80 text-sm font-medium"
            >
              View All
            </button>
          </div>
          <div className="space-y-3">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-md">
                <div className="text-sm font-medium text-textPrimary min-w-0">
                  {event.time}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-textPrimary">{event.title}</div>
                  <div className="text-xs text-textSecondary">{event.location}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Today's Meals */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-textPrimary">Today's Meals</h3>
            <button
              onClick={() => setCurrentView('meals')}
              className="text-primary hover:text-primary/80 text-sm font-medium"
            >
              Plan More
            </button>
          </div>
          <div className="space-y-3">
            {todaysMeals.map((meal, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-md">
                <div className="flex-1">
                  <div className="text-sm font-medium text-textPrimary">{meal.meal}</div>
                  <div className="text-xs text-textSecondary">{meal.dish}</div>
                </div>
                {meal.status === 'completed' ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <Clock className="w-5 h-5 text-yellow-500" />
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard