import React from 'react'
import { Link } from 'react-router-dom'
import { Users, Target, Clock, BookOpen, ArrowRight } from 'lucide-react'

const Hero = () => {
  return (
    <section id="home" className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mb-7">
            <div className="text-sm uppercase tracking-wider text-blue-400 mb-3 font-semibold">Class Connect</div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
              Find your perfect
              <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Study Partners</span>
            </h1>
          </div>
          <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
            Connect with students who share your classes, study goals, and schedule. 
            Upload your schedule, set your goals, and find compatible study partners instantly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup" className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-700 text-white rounded-lg hover:from-blue-600 hover:to-purple-800 transition-all text-lg font-semibold">
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/login" className="inline-flex items-center space-x-2 px-8 py-4 border border-gray-600 text-gray-300 rounded-lg hover:bg-white/5 transition-colors text-lg font-semibold">
              <span>Sign In</span>
            </Link>
          </div>
        </div>

        {/* Features Preview */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white/5 rounded-xl border border-white/10">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Upload Schedule</h3>
            <p className="text-gray-400">Add your classes and schedule to find students in the same courses</p>
          </div>

          <div className="text-center p-6 bg-white/5 rounded-xl border border-white/10">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Set Goals</h3>
            <p className="text-gray-400">Define your study goals and target grades for better matching</p>
          </div>

          <div className="text-center p-6 bg-white/5 rounded-xl border border-white/10">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Find Matches</h3>
            <p className="text-gray-400">Get matched with compatible study partners based on your preferences</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
