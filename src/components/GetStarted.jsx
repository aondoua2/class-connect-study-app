import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Users, Target, Clock, BookOpen, CheckCircle } from 'lucide-react'

const GetStarted = () => {
  const features = [
    {
      icon: BookOpen,
      title: 'Upload Your Schedule',
      description: 'Add your classes, teachers, and schedule information to find students in the same courses',
      color: 'from-blue-500 to-blue-700'
    },
    {
      icon: Target,
      title: 'Set Study Goals',
      description: 'Define your study objectives, target grades, and learning preferences for better matching',
      color: 'from-purple-500 to-purple-700'
    },
    {
      icon: Clock,
      title: 'Share Availability',
      description: 'Select your available study times to find partners with compatible schedules',
      color: 'from-green-500 to-green-700'
    },
    {
      icon: Users,
      title: 'Find Perfect Matches',
      description: 'Get matched with students who share your classes, goals, and availability',
      color: 'from-orange-500 to-orange-700'
    }
  ]

  return (
    <section id="get-started" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">How It Works</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Get matched with compatible study partners in just a few simple steps
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="text-center group">
                <div className={`w-20 h-20 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl border border-white/10 p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Ready to Find Your Study Partners?</h3>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of students who have already found their perfect study groups
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-700 text-white rounded-lg hover:from-blue-600 hover:to-purple-800 transition-all text-lg font-semibold"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center space-x-2 px-8 py-4 border border-gray-600 text-gray-300 rounded-lg hover:bg-white/5 transition-colors text-lg font-semibold"
            >
              <span>Sign In</span>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pt-8 border-t border-white/10">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">10,000+</div>
              <div className="text-gray-400">Students Connected</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">2,500+</div>
              <div className="text-gray-400">Study Groups Created</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">95%</div>
              <div className="text-gray-400">Match Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default GetStarted
