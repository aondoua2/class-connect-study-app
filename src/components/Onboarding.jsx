import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, Calendar, Target, Clock, Check, ArrowRight, ArrowLeft, BookOpen, Users, Trophy } from 'lucide-react'

const Onboarding = ({ user }) => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Step 1: Schedule
    classes: [],
    // Step 2: Matching questions
    studyGoals: [],
    targetGrade: '',
    averageGrade: '',
    // Step 3: Availability
    availability: []
  })
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const steps = [
    { id: 1, title: 'Upload Schedule', description: 'Add your classes and schedule' },
    { id: 2, title: 'Study Preferences', description: 'Tell us about your goals' },
    { id: 3, title: 'Availability', description: 'When can you study?' }
  ]

  const studyGoalOptions = [
    { id: 'good-grade', label: 'Get a good grade', icon: Trophy },
    { id: 'social', label: 'Social learning', icon: Users },
    { id: 'test-prep', label: 'Test preparation', icon: BookOpen },
    { id: 'understanding', label: 'Better understanding', icon: Target },
    { id: 'homework', label: 'Homework help', icon: BookOpen }
  ]

  const gradeOptions = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'F']

  const timeSlots = [
    '6:00 AM', '7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
    '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM', '11:00 PM'
  ]

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

  const handleClassAdd = () => {
    setFormData({
      ...formData,
      classes: [...formData.classes, { subject: '', teacher: '', section: '', time: '' }]
    })
  }

  const handleClassChange = (index, field, value) => {
    const updatedClasses = [...formData.classes]
    updatedClasses[index][field] = value
    setFormData({ ...formData, classes: updatedClasses })
  }

  const handleClassRemove = (index) => {
    const updatedClasses = formData.classes.filter((_, i) => i !== index)
    setFormData({ ...formData, classes: updatedClasses })
  }

  const handleGoalToggle = (goalId) => {
    const updatedGoals = formData.studyGoals.includes(goalId)
      ? formData.studyGoals.filter(id => id !== goalId)
      : [...formData.studyGoals, goalId]
    setFormData({ ...formData, studyGoals: updatedGoals })
  }

  const handleAvailabilityToggle = (day, time) => {
    const slot = `${day}-${time}`
    const updatedAvailability = formData.availability.includes(slot)
      ? formData.availability.filter(s => s !== slot)
      : [...formData.availability, slot]
    setFormData({ ...formData, availability: updatedAvailability })
  }

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    } else {
      handleSubmit()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      // Update user data with onboarding info
      const updatedUser = { ...user, isOnboarded: true, ...formData }
      localStorage.setItem('studyBuddyUser', JSON.stringify(updatedUser))
      navigate('/matching')
      setIsLoading(false)
    }, 1000)
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.classes.length > 0 && formData.classes.every(c => c.subject && c.teacher)
      case 2:
        return formData.studyGoals.length > 0 && formData.targetGrade && formData.averageGrade
      case 3:
        return formData.availability.length > 0
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Progress */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= step.id
                    ? 'bg-blue-500 border-blue-500 text-white'
                    : 'border-gray-600 text-gray-400'
                }`}>
                  {currentStep > step.id ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <span className="text-sm font-medium">{step.id}</span>
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-4 ${
                    currentStep > step.id ? 'bg-blue-500' : 'bg-gray-600'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-2">{steps[currentStep - 1].title}</h1>
            <p className="text-gray-400">{steps[currentStep - 1].description}</p>
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8">
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <Upload className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                <h2 className="text-2xl font-semibold text-white mb-2">Add Your Classes</h2>
                <p className="text-gray-400">Tell us about your current classes to find study partners</p>
              </div>

              <div className="space-y-4">
                {formData.classes.map((classItem, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-white/5 rounded-lg border border-white/10">
                    <input
                      type="text"
                      placeholder="Subject (e.g., Biology 101)"
                      value={classItem.subject}
                      onChange={(e) => handleClassChange(index, 'subject', e.target.value)}
                      className="px-3 py-2 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="text"
                      placeholder="Teacher/Professor"
                      value={classItem.teacher}
                      onChange={(e) => handleClassChange(index, 'teacher', e.target.value)}
                      className="px-3 py-2 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="text"
                      placeholder="Section (e.g., 001)"
                      value={classItem.section}
                      onChange={(e) => handleClassChange(index, 'section', e.target.value)}
                      className="px-3 py-2 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        placeholder="Time (e.g., MWF 10:00)"
                        value={classItem.time}
                        onChange={(e) => handleClassChange(index, 'time', e.target.value)}
                        className="flex-1 px-3 py-2 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        onClick={() => handleClassRemove(index)}
                        className="px-3 py-2 text-red-400 hover:text-red-300"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={handleClassAdd}
                className="w-full py-3 border-2 border-dashed border-gray-600 rounded-lg text-gray-400 hover:text-white hover:border-gray-500 transition-colors"
              >
                + Add Another Class
              </button>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <Target className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                <h2 className="text-2xl font-semibold text-white mb-2">Study Goals</h2>
                <p className="text-gray-400">What are you hoping to achieve with study groups?</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {studyGoalOptions.map((goal) => {
                  const Icon = goal.icon
                  const isSelected = formData.studyGoals.includes(goal.id)
                  return (
                    <button
                      key={goal.id}
                      onClick={() => handleGoalToggle(goal.id)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        isSelected
                          ? 'border-blue-500 bg-blue-500/20 text-white'
                          : 'border-gray-600 bg-white/5 text-gray-400 hover:border-gray-500'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className="w-6 h-6" />
                        <span className="font-medium">{goal.label}</span>
                      </div>
                    </button>
                  )
                })}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Target grade in this class
                  </label>
                  <select
                    value={formData.targetGrade}
                    onChange={(e) => setFormData({ ...formData, targetGrade: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select target grade</option>
                    {gradeOptions.map(grade => (
                      <option key={grade} value={grade}>{grade}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Average grade in similar classes
                  </label>
                  <select
                    value={formData.averageGrade}
                    onChange={(e) => setFormData({ ...formData, averageGrade: e.target.value })}
                    className="w-full px-3 py-2 bg-white/5 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select average grade</option>
                    {gradeOptions.map(grade => (
                      <option key={grade} value={grade}>{grade}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <Clock className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                <h2 className="text-2xl font-semibold text-white mb-2">Study Availability</h2>
                <p className="text-gray-400">Select the times when you're available to study</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr>
                      <th className="text-left text-gray-300 p-2">Time</th>
                      {days.map(day => (
                        <th key={day} className="text-center text-gray-300 p-2 min-w-[100px]">
                          {day}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {timeSlots.map(time => (
                      <tr key={time}>
                        <td className="text-gray-300 p-2 font-medium">{time}</td>
                        {days.map(day => {
                          const slot = `${day}-${time}`
                          const isSelected = formData.availability.includes(slot)
                          return (
                            <td key={day} className="p-1">
                              <button
                                onClick={() => handleAvailabilityToggle(day, time)}
                                className={`w-full h-8 rounded ${
                                  isSelected
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                }`}
                              >
                                {isSelected && <Check className="w-4 h-4 mx-auto" />}
                              </button>
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between pt-8 border-t border-white/10">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="flex items-center space-x-2 px-6 py-3 text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              onClick={handleNext}
              disabled={!isStepValid() || isLoading}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-700 text-white rounded-lg hover:from-blue-600 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <span>{currentStep === 3 ? (isLoading ? 'Setting up...' : 'Complete Setup') : 'Next'}</span>
              {currentStep < 3 && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Onboarding
