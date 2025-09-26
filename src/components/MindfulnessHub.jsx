import React, { useState } from 'react'
import { Heart, Play, Pause, Clock, Star, Volume2, Headphones, Timer } from 'lucide-react'
import Card from './ui/Card'

const MindfulnessHub = () => {
  const [currentSession, setCurrentSession] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All', color: 'bg-gray-500' },
    { id: 'stress-relief', name: 'Stress Relief', color: 'bg-blue-500' },
    { id: 'focus', name: 'Focus', color: 'bg-green-500' },
    { id: 'sleep', name: 'Sleep', color: 'bg-purple-500' },
    { id: 'energy', name: 'Energy Boost', color: 'bg-orange-500' }
  ]

  const sessions = [
    {
      id: 1,
      title: '5-Minute Breathing Space',
      description: 'Quick stress relief for busy moments',
      duration: 5,
      type: 'audio',
      category: 'stress-relief',
      rating: 4.8,
      plays: 1234,
      tags: ['breathing', 'calm', 'quick']
    },
    {
      id: 2,
      title: 'Morning Energy Meditation',
      description: 'Start your day with intention and energy',
      duration: 10,
      type: 'audio',
      category: 'energy',
      rating: 4.9,
      plays: 987,
      tags: ['morning', 'energy', 'motivation']
    },
    {
      id: 3,
      title: 'Focus Flow',
      description: 'Enhance concentration and mental clarity',
      duration: 15,
      type: 'audio',
      category: 'focus',
      rating: 4.7,
      plays: 756,
      tags: ['focus', 'productivity', 'clarity']
    },
    {
      id: 4,
      title: 'Bedtime Body Scan',
      description: 'Gentle relaxation for peaceful sleep',
      duration: 20,
      type: 'audio',
      category: 'sleep',
      rating: 4.9,
      plays: 1567,
      tags: ['sleep', 'relaxation', 'body-scan']
    },
    {
      id: 5,
      title: 'Gratitude Practice',
      description: 'Cultivate appreciation and positive mindset',
      duration: 8,
      type: 'text',
      category: 'stress-relief',
      rating: 4.6,
      plays: 432,
      tags: ['gratitude', 'positive', 'mindset']
    },
    {
      id: 6,
      title: 'Quick Reset',
      description: 'Reset your mind between tasks',
      duration: 3,
      type: 'audio',
      category: 'focus',
      rating: 4.5,
      plays: 2134,
      tags: ['reset', 'quick', 'transition']
    }
  ]

  const todayStats = {
    sessionsCompleted: 2,
    minutesPracticed: 13,
    streak: 7
  }

  const filteredSessions = selectedCategory === 'all' 
    ? sessions 
    : sessions.filter(session => session.category === selectedCategory)

  const playSession = (session) => {
    setCurrentSession(session)
    setIsPlaying(true)
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const formatDuration = (minutes) => {
    return `${minutes} min`
  }

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-textPrimary mb-2">Mindfulness Hub</h1>
          <p className="text-textSecondary">Take a moment for yourself - you deserve it</p>
        </div>
        <div className="flex items-center space-x-4 mt-4 lg:mt-0">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{todayStats.sessionsCompleted}</div>
            <div className="text-xs text-textSecondary">Sessions Today</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">{todayStats.minutesPracticed}</div>
            <div className="text-xs text-textSecondary">Minutes</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-500">{todayStats.streak}</div>
            <div className="text-xs text-textSecondary">Day Streak</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => playSession(sessions[0])}>
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-textPrimary">Need a Quick Break?</h3>
              <p className="text-sm text-textSecondary">5-minute stress relief</p>
            </div>
          </div>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => playSession(sessions[2])}>
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
              <Timer className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-textPrimary">Boost Focus</h3>
              <p className="text-sm text-textSecondary">15-minute concentration</p>
            </div>
          </div>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => playSession(sessions[1])}>
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
              <Volume2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-textPrimary">Morning Energy</h3>
              <p className="text-sm text-textSecondary">10-minute energizer</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Sessions Library */}
        <div className="xl:col-span-3">
          <Card>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
              <h3 className="font-semibold text-textPrimary">Sessions Library</h3>
              <div className="flex flex-wrap gap-2 mt-4 lg:mt-0">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-3 py-1 rounded-full text-sm transition-colors ${
                      selectedCategory === category.id
                        ? `${category.color} text-white`
                        : 'bg-gray-100 text-textSecondary hover:bg-gray-200'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredSessions.map((session) => (
                <div
                  key={session.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => playSession(session)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-medium text-textPrimary mb-1">{session.title}</h4>
                      <p className="text-sm text-textSecondary">{session.description}</p>
                    </div>
                    <div className="ml-4">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <Play className="w-5 h-5 text-white ml-0.5" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-textSecondary mb-3">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {formatDuration(session.duration)}
                      </div>
                      <div className="flex items-center">
                        {session.type === 'audio' ? (
                          <Headphones className="w-4 h-4 mr-1" />
                        ) : (
                          <Timer className="w-4 h-4 mr-1" />
                        )}
                        {session.type}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500 mr-1" />
                      {session.rating}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {session.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-xs text-textSecondary rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Current Session / Player */}
        <div className="space-y-6">
          {currentSession && (
            <Card>
              <h3 className="font-semibold text-textPrimary mb-4">Now Playing</h3>
              <div className="text-center">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <button onClick={togglePlayPause}>
                    {isPlaying ? (
                      <Pause className="w-8 h-8 text-white" />
                    ) : (
                      <Play className="w-8 h-8 text-white ml-1" />
                    )}
                  </button>
                </div>
                <h4 className="font-medium text-textPrimary mb-2">{currentSession.title}</h4>
                <p className="text-sm text-textSecondary mb-4">{currentSession.description}</p>
                
                {/* Progress bar */}
                <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '35%' }}></div>
                </div>
                
                <div className="flex justify-between text-sm text-textSecondary">
                  <span>1:45</span>
                  <span>{formatDuration(currentSession.duration)}</span>
                </div>
              </div>
            </Card>
          )}

          {/* Daily Goal */}
          <Card>
            <h3 className="font-semibold text-textPrimary mb-4">Daily Goal</h3>
            <div className="text-center">
              <div className="relative w-24 h-24 mx-auto mb-4">
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-gray-200"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={`${2 * Math.PI * 40}`}
                    strokeDashoffset={`${2 * Math.PI * 40 * (1 - 0.65)}`}
                    className="text-primary"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold text-textPrimary">65%</span>
                </div>
              </div>
              <p className="text-sm text-textSecondary">13 of 20 minutes</p>
              <p className="text-xs text-textSecondary mt-1">7 minutes to go!</p>
            </div>
          </Card>

          {/* Streak & Achievements */}
          <Card>
            <h3 className="font-semibold text-textPrimary mb-4">Achievements</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-2 bg-yellow-50 rounded-md">
                <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                  <Star className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-sm font-medium text-textPrimary">7-Day Streak!</div>
                  <div className="text-xs text-textSecondary">Keep it going</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-2 bg-blue-50 rounded-md">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <Heart className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-sm font-medium text-textPrimary">Stress Buster</div>
                  <div className="text-xs text-textSecondary">10 stress relief sessions</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default MindfulnessHub