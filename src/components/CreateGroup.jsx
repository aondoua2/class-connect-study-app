import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, X, Users, Calendar, Clock, MapPin, BookOpen, Target } from 'lucide-react'

const CreateGroup = ({ user }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    class: '',
    maxMembers: 6,
    schedule: [],
    location: '',
    objectives: []
  })
  const [isLoading, setIsLoading] = useState(false)
  const [newSchedule, setNewSchedule] = useState({ day: '', time: '', location: '' })
  const [newObjective, setNewObjective] = useState('')
  const navigate = useNavigate()

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  const timeSlots = [
    '6:00 AM', '7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
    '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM', '11:00 PM'
  ]

  const handleInputChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value
    })
  }

  const handleAddSchedule = () => {
    if (newSchedule.day && newSchedule.time) {
      setFormData({
        ...formData,
        schedule: [...formData.schedule, { ...newSchedule, id: Date.now() }]
      })
      setNewSchedule({ day: '', time: '', location: '' })
    }
  }

  const handleRemoveSchedule = (id) => {
    setFormData({
      ...formData,
      schedule: formData.schedule.filter(item => item.id !== id)
    })
  }

  const handleAddObjective = () => {
    if (newObjective.trim()) {
      setFormData({
        ...formData,
        objectives: [...formData.objectives, { id: Date.now(), text: newObjective.trim() }]
      })
      setNewObjective('')
    }
  }

  const handleRemoveObjective = (id) => {
    setFormData({
      ...formData,
      objectives: formData.objectives.filter(item => item.id !== id)
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      // In a real app, this would create the group via API
      console.log('Creating group:', formData)
      navigate('/study-groups')
      setIsLoading(false)
    }, 1000)
  }

  const isFormValid = () => {
    return formData.name && formData.description && formData.class && formData.schedule.length > 0
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Create Study Group</h1>
          <p className="text-gray-400 text-lg">
            Set up a new study group and invite your classmates
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-8">
            <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
              <BookOpen className="w-6 h-6 mr-3 text-blue-400" />
              Basic Information
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Group Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="e.g., Biology 101 Study Group"
                  className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe what this study group will focus on..."
                  rows={4}
                  className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Class/Subject
                  </label>
                  <input
                    type="text"
                    value={formData.class}
                    onChange={(e) => handleInputChange('class', e.target.value)}
                    placeholder="e.g., Biology 101"
                    className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Maximum Members
                  </label>
                  <select
                    value={formData.maxMembers}
                    onChange={(e) => handleInputChange('maxMembers', parseInt(e.target.value))}
                    className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {[4, 6, 8, 10, 12].map(num => (
                      <option key={num} value={num}>{num} members</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Schedule */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-8">
            <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
              <Calendar className="w-6 h-6 mr-3 text-green-400" />
              Study Schedule
            </h2>

            <div className="space-y-6">
              {/* Add New Schedule Item */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <select
                  value={newSchedule.day}
                  onChange={(e) => setNewSchedule({ ...newSchedule, day: e.target.value })}
                  className="px-3 py-2 bg-white/5 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Day</option>
                  {days.map(day => (
                    <option key={day} value={day}>{day}</option>
                  ))}
                </select>

                <select
                  value={newSchedule.time}
                  onChange={(e) => setNewSchedule({ ...newSchedule, time: e.target.value })}
                  className="px-3 py-2 bg-white/5 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Time</option>
                  {timeSlots.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>

                <input
                  type="text"
                  value={newSchedule.location}
                  onChange={(e) => setNewSchedule({ ...newSchedule, location: e.target.value })}
                  placeholder="Location (optional)"
                  className="px-3 py-2 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                  type="button"
                  onClick={handleAddSchedule}
                  className="flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-700 text-white rounded-lg hover:from-blue-600 hover:to-purple-800 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add</span>
                </button>
              </div>

              {/* Schedule List */}
              {formData.schedule.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-gray-300">Scheduled Sessions</h4>
                  {formData.schedule.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                      <div className="flex items-center space-x-4">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-white">{item.day} {item.time}</span>
                        {item.location && (
                          <>
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-300">{item.location}</span>
                          </>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveSchedule(item.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Objectives */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-8">
            <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
              <Target className="w-6 h-6 mr-3 text-purple-400" />
              Study Objectives
            </h2>

            <div className="space-y-6">
              {/* Add New Objective */}
              <div className="flex space-x-4">
                <input
                  type="text"
                  value={newObjective}
                  onChange={(e) => setNewObjective(e.target.value)}
                  placeholder="e.g., Review chapter 5, Practice problems, Prepare for midterm"
                  className="flex-1 px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddObjective())}
                />
                <button
                  type="button"
                  onClick={handleAddObjective}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-700 text-white rounded-lg hover:from-blue-600 hover:to-purple-800 transition-all"
                >
                  Add
                </button>
              </div>

              {/* Objectives List */}
              {formData.objectives.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-gray-300">Study Goals</h4>
                  {formData.objectives.map((objective) => (
                    <div key={objective.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                      <span className="text-white">{objective.text}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveObjective(objective.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate('/study-groups')}
              className="px-6 py-3 border border-gray-600 text-gray-300 rounded-lg hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isFormValid() || isLoading}
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-700 text-white rounded-lg hover:from-blue-600 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isLoading ? 'Creating Group...' : 'Create Study Group'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateGroup
