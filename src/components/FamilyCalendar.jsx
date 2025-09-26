import React, { useState } from 'react'
import { Calendar, Plus, Clock, MapPin, Users, ChevronLeft, ChevronRight, Filter } from 'lucide-react'
import Card from './ui/Card'
import { useApp } from '../App'
import { format, startOfWeek, addDays, isSameDay, addWeeks, subWeeks } from 'date-fns'

const FamilyCalendar = () => {
  const { user } = useApp()
  const [currentWeek, setCurrentWeek] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [viewMode, setViewMode] = useState('week') // week, month

  // Sample events data
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Emma\'s Soccer Practice',
      startTime: new Date(2024, 11, 23, 9, 0),
      endTime: new Date(2024, 11, 23, 10, 30),
      location: 'Community Park',
      attendees: ['Emma'],
      color: 'bg-blue-500'
    },
    {
      id: 2,
      title: 'Pediatrician Appointment',
      startTime: new Date(2024, 11, 23, 14, 30),
      endTime: new Date(2024, 11, 23, 15, 30),
      location: 'Dr. Wilson\'s Office',
      attendees: ['Jake'],
      color: 'bg-red-500'
    },
    {
      id: 3,
      title: 'Family Movie Night',
      startTime: new Date(2024, 11, 24, 19, 0),
      endTime: new Date(2024, 11, 24, 21, 0),
      location: 'Home',
      attendees: ['Emma', 'Jake', 'Mike', 'Sarah'],
      color: 'bg-green-500'
    },
    {
      id: 4,
      title: 'Piano Lesson',
      startTime: new Date(2024, 11, 25, 16, 0),
      endTime: new Date(2024, 11, 25, 17, 0),
      location: 'Music School',
      attendees: ['Emma'],
      color: 'bg-purple-500'
    }
  ])

  const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 })
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))

  const getEventsForDate = (date) => {
    return events.filter(event => isSameDay(event.startTime, date))
  }

  const getEventsForDay = (date) => {
    return events.filter(event => isSameDay(event.startTime, date))
  }

  const formatTime = (date) => {
    return format(date, 'h:mm a')
  }

  const upcomingEvents = events
    .filter(event => event.startTime >= new Date())
    .sort((a, b) => a.startTime - b.startTime)
    .slice(0, 5)

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-textPrimary mb-2">Family Calendar</h1>
          <p className="text-textSecondary">Keep everyone on the same schedule</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 mt-4 lg:mt-0">
          <button className="flex items-center justify-center px-4 py-2 border border-gray-300 text-textPrimary rounded-md hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </button>
          <button className="flex items-center justify-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors">
            <Plus className="w-4 h-4 mr-2" />
            Add Event
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Calendar View */}
        <div className="xl:col-span-3">
          <Card>
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setCurrentWeek(subWeeks(currentWeek, 1))}
                  className="p-2 hover:bg-gray-100 rounded-md transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <h3 className="font-semibold text-textPrimary">
                  {format(weekStart, 'MMMM d')} - {format(addDays(weekStart, 6), 'MMMM d, yyyy')}
                </h3>
                <button
                  onClick={() => setCurrentWeek(addWeeks(currentWeek, 1))}
                  className="p-2 hover:bg-gray-100 rounded-md transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => setViewMode('week')}
                  className={`px-3 py-1 rounded-md text-sm transition-colors ${
                    viewMode === 'week' ? 'bg-primary text-white' : 'text-textSecondary hover:bg-gray-100'
                  }`}
                >
                  Week
                </button>
                <button
                  onClick={() => setViewMode('month')}
                  className={`px-3 py-1 rounded-md text-sm transition-colors ${
                    viewMode === 'month' ? 'bg-primary text-white' : 'text-textSecondary hover:bg-gray-100'
                  }`}
                >
                  Month
                </button>
              </div>
            </div>

            {/* Week View */}
            <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-lg overflow-hidden">
              {weekDays.map((day, index) => {
                const dayEvents = getEventsForDay(day)
                const isToday = isSameDay(day, new Date())
                return (
                  <div key={index} className="bg-white min-h-[120px] p-2">
                    <div className={`text-center pb-2 ${isToday ? 'text-primary font-semibold' : 'text-textSecondary'}`}>
                      <div className="text-xs">{format(day, 'EEE')}</div>
                      <div className={`text-lg ${isToday ? 'bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto' : ''}`}>
                        {format(day, 'd')}
                      </div>
                    </div>
                    <div className="space-y-1">
                      {dayEvents.map((event) => (
                        <div
                          key={event.id}
                          className={`text-xs p-1 rounded text-white cursor-pointer ${event.color}`}
                        >
                          <div className="font-medium truncate">{event.title}</div>
                          <div className="opacity-75">{formatTime(event.startTime)}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Add */}
          <Card>
            <h3 className="font-semibold text-textPrimary mb-4">Quick Add Event</h3>
            <form className="space-y-3">
              <input
                type="text"
                placeholder="Event title"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="datetime-local"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Select family member</option>
                {user.familyMembers.map(member => (
                  <option key={member.memberId} value={member.name}>{member.name}</option>
                ))}
              </select>
              <button
                type="submit"
                className="w-full px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
              >
                Add Event
              </button>
            </form>
          </Card>

          {/* Upcoming Events */}
          <Card>
            <h3 className="font-semibold text-textPrimary mb-4">Upcoming Events</h3>
            <div className="space-y-3">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="p-3 bg-gray-50 rounded-md">
                  <div className="font-medium text-textPrimary text-sm">{event.title}</div>
                  <div className="text-xs text-textSecondary flex items-center mt-1">
                    <Clock className="w-3 h-3 mr-1" />
                    {format(event.startTime, 'MMM d, h:mm a')}
                  </div>
                  {event.location && (
                    <div className="text-xs text-textSecondary flex items-center mt-1">
                      <MapPin className="w-3 h-3 mr-1" />
                      {event.location}
                    </div>
                  )}
                  <div className="text-xs text-textSecondary flex items-center mt-1">
                    <Users className="w-3 h-3 mr-1" />
                    {event.attendees.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Family Members */}
          <Card>
            <h3 className="font-semibold text-textPrimary mb-4">Family Members</h3>
            <div className="space-y-2">
              {[...user.familyMembers, { name: user.firstName, role: 'mom' }].map((member, index) => (
                <div key={index} className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-50">
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {member.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-textPrimary">{member.name}</div>
                    <div className="text-xs text-textSecondary capitalize">{member.role}</div>
                  </div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default FamilyCalendar