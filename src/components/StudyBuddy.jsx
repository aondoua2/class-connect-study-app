import React from 'react'

const StudyBuddy = () => {
  return (
    <section id="studybuddy" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Study Buddy Match</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Matches students looking for partners with the same subject and overlapping schedules.
          </p>
        </div>

        {/* Illustrative Image */}
        <div className="mb-14">
          <img
            src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1600&q=60"
            alt="Students studying together with laptops and notes"
            className="w-full h-64 md:h-80 object-cover rounded-3xl shadow-lg"
            loading="lazy"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Lightweight Setup',
              items: ['Set class/course (e.g., MATH 221)', 'Enter availability windows', 'Optional study preferences']
            },
            {
              title: 'Matching',
              items: ['Same course + overlapping time', 'Filter by group size or location', 'One-click connect to message']
            },
            {
              title: 'Why it Helps',
              items: ['Solves “I want a study group but don’t know who to ask.”', 'Reduces friction to find partners', 'Encourages consistent study habits']
            }
          ].map((card, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md hover:ring-1 hover:ring-primary-200 transition-all duration-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{card.title}</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                {card.items.map((it, i) => (
                  <li key={i}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StudyBuddy
