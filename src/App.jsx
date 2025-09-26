import React, { useState } from 'react'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')
  const [user, setUser] = useState(null)

  const handleLogin = () => {
    setUser({ name: 'John Doe', email: 'john@university.edu' })
    setCurrentPage('onboarding')
  }

  const handleCompleteOnboarding = () => {
    setCurrentPage('matching')
  }

  const handleCreateGroup = () => {
    setCurrentPage('groups')
  }

  const handleBackToMatching = () => {
    setCurrentPage('matching')
  }

  const handleBackToLanding = () => {
    setUser(null)
    setCurrentPage('landing')
  }

  // Landing Page
  if (currentPage === 'landing') {
    return (
      <div style={{
        background: 'black',
        minHeight: '100vh',
        color: 'white',
        fontFamily: 'Arial, sans-serif'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '30px 50px',
          borderBottom: '2px solid #fff'
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{
              width: '50px',
              height: '50px',
              background: 'white',
              borderRadius: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '15px'
            }}>
              <span style={{ color: 'black', fontWeight: 'bold', fontSize: '24px' }}>C</span>
            </div>
            <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>Class Connect</h1>
          </div>
          <button onClick={handleLogin} style={{
            background: 'white',
            color: 'black',
            padding: '12px 24px',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold'
          }}>
            Sign In
          </button>
        </div>

        {/* Hero Section */}
        <div style={{ textAlign: 'center', padding: '120px 50px' }}>
          <h1 style={{ fontSize: '4.5rem', marginBottom: '30px', fontWeight: 'bold', lineHeight: '1.1' }}>
            Find Your Perfect Study Partners
          </h1>
          <p style={{ fontSize: '1.5rem', marginBottom: '50px', color: '#ccc', maxWidth: '700px', margin: '0 auto 50px auto', lineHeight: '1.6' }}>
            Connect with students who share your classes, goals, and schedule
          </p>
          <button onClick={handleLogin} style={{
            background: 'white',
            color: 'black',
            padding: '20px 40px',
            border: 'none',
            borderRadius: '30px',
            fontSize: '1.2rem',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}>
            Get Started Free
          </button>
        </div>

        {/* Features */}
        <div style={{ padding: '120px 50px', background: '#111' }}>
          <div style={{ textAlign: 'center', marginBottom: '100px' }}>
            <h2 style={{ fontSize: '3.5rem', marginBottom: '30px', fontWeight: 'bold' }}>How It Works</h2>
            <p style={{ fontSize: '1.3rem', color: '#ccc' }}>Get started in just 3 simple steps</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '50px' }}>
            <div style={{ textAlign: 'center', padding: '40px', background: 'black', border: '2px solid #fff', borderRadius: '20px' }}>
              <div style={{ fontSize: '4rem', marginBottom: '25px' }}>📸</div>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '20px', fontWeight: 'bold' }}>1. Upload Schedule</h3>
              <p style={{ color: '#ccc', fontSize: '1.1rem', lineHeight: '1.6' }}>Take a photo or upload your class schedule</p>
            </div>
            <div style={{ textAlign: 'center', padding: '40px', background: 'black', border: '2px solid #fff', borderRadius: '20px' }}>
              <div style={{ fontSize: '4rem', marginBottom: '25px' }}>🎯</div>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '20px', fontWeight: 'bold' }}>2. Set Goals</h3>
              <p style={{ color: '#ccc', fontSize: '1.1rem', lineHeight: '1.6' }}>Tell us your study goals and target grades</p>
            </div>
            <div style={{ textAlign: 'center', padding: '40px', background: 'black', border: '2px solid #fff', borderRadius: '20px' }}>
              <div style={{ fontSize: '4rem', marginBottom: '25px' }}>👥</div>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '20px', fontWeight: 'bold' }}>3. Find Matches</h3>
              <p style={{ color: '#ccc', fontSize: '1.1rem', lineHeight: '1.6' }}>Connect with compatible study partners</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{ padding: '120px 50px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '80px', fontWeight: 'bold' }}>Join Thousands of Students</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '50px' }}>
            <div>
              <div style={{ fontSize: '4rem', fontWeight: 'bold', color: 'white', marginBottom: '15px' }}>10K+</div>
              <div style={{ color: '#ccc', fontSize: '1.2rem' }}>Active Students</div>
            </div>
            <div>
              <div style={{ fontSize: '4rem', fontWeight: 'bold', color: 'white', marginBottom: '15px' }}>5K+</div>
              <div style={{ color: '#ccc', fontSize: '1.2rem' }}>Study Groups</div>
            </div>
            <div>
              <div style={{ fontSize: '4rem', fontWeight: 'bold', color: 'white', marginBottom: '15px' }}>95%</div>
              <div style={{ color: '#ccc', fontSize: '1.2rem' }}>Success Rate</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: '60px 50px', textAlign: 'center', borderTop: '2px solid #fff' }}>
          <p style={{ color: '#ccc', fontSize: '1.1rem' }}>© 2024 Class Connect. All rights reserved.</p>
        </div>
      </div>
    )
  }

  // Onboarding Page
  if (currentPage === 'onboarding') {
    return (
      <div style={{
        background: 'black',
        minHeight: '100vh',
        color: 'white',
        fontFamily: 'Arial, sans-serif'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '30px 50px',
          borderBottom: '2px solid #fff'
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{
              width: '50px',
              height: '50px',
              background: 'white',
              borderRadius: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '15px'
            }}>
              <span style={{ color: 'black', fontWeight: 'bold', fontSize: '24px' }}>C</span>
            </div>
            <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>Class Connect</h1>
          </div>
          <button onClick={handleBackToLanding} style={{
            background: 'transparent',
            color: 'white',
            padding: '12px 24px',
            border: '2px solid #fff',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '500'
          }}>
            Logout
          </button>
        </div>

        {/* Onboarding Content */}
        <div style={{ padding: '60px 50px', maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🎓</div>
            <h1 style={{ fontSize: '3.5rem', marginBottom: '20px', fontWeight: 'bold' }}>Complete Your Profile</h1>
            <p style={{ fontSize: '1.3rem', color: '#ccc', maxWidth: '600px', margin: '0 auto' }}>
              Let's get to know you better so we can find your perfect study partners!
            </p>
          </div>
          
          {/* Step 1: Upload Schedule */}
          <div style={{ 
            background: 'black', 
            padding: '50px', 
            borderRadius: '25px', 
            marginBottom: '40px',
            border: '2px solid #fff'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px' }}>
              <div style={{
                width: '50px',
                height: '50px',
                background: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '20px',
                color: 'black',
                fontSize: '20px',
                fontWeight: 'bold'
              }}>
                1
              </div>
              <h2 style={{ fontSize: '2.2rem', margin: 0, color: 'white' }}>📸 Upload Your Schedule</h2>
            </div>
            
            <div style={{ marginBottom: '30px' }}>
              <p style={{ color: '#ccc', fontSize: '1.1rem', marginBottom: '20px' }}>
                Take a picture or upload your class schedule so we can automatically extract your classes!
              </p>
              
              {/* Upload Area */}
              <div style={{
                border: '3px dashed #fff',
                borderRadius: '15px',
                padding: '40px',
                textAlign: 'center',
                background: '#111',
                marginBottom: '20px'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '15px' }}>📷</div>
                <h3 style={{ color: 'white', marginBottom: '10px' }}>Upload Schedule Photo</h3>
                <p style={{ color: '#ccc', marginBottom: '20px' }}>Drag & drop or click to upload</p>
                <button style={{
                  background: 'white',
                  color: 'black',
                  padding: '15px 30px',
                  border: 'none',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: 'bold'
                }}>
                  Choose File
                </button>
              </div>

              {/* Manual Entry */}
              <div style={{ marginTop: '30px' }}>
                <h4 style={{ color: 'white', marginBottom: '15px' }}>Or enter manually:</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
                  <input placeholder="Subject (e.g., Biology 101)" style={{
                    padding: '15px',
                    background: 'black',
                    border: '2px solid #fff',
                    borderRadius: '10px',
                    color: 'white',
                    fontSize: '16px'
                  }} />
                  <input placeholder="Teacher/Professor" style={{
                    padding: '15px',
                    background: 'black',
                    border: '2px solid #fff',
                    borderRadius: '10px',
                    color: 'white',
                    fontSize: '16px'
                  }} />
                  <input placeholder="Section (e.g., 001)" style={{
                    padding: '15px',
                    background: 'black',
                    border: '2px solid #fff',
                    borderRadius: '10px',
                    color: 'white',
                    fontSize: '16px'
                  }} />
                </div>
                <button style={{
                  background: 'transparent',
                  color: 'white',
                  padding: '15px 30px',
                  border: '2px solid #fff',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  marginTop: '15px',
                  fontSize: '16px',
                  fontWeight: '500'
                }}>
                  + Add Another Class
                </button>
              </div>
            </div>
          </div>

          {/* Step 2: Study Goals */}
          <div style={{ 
            background: 'black', 
            padding: '50px', 
            borderRadius: '25px', 
            marginBottom: '40px',
            border: '2px solid #fff'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px' }}>
              <div style={{
                width: '50px',
                height: '50px',
                background: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '20px',
                color: 'black',
                fontSize: '20px',
                fontWeight: 'bold'
              }}>
                2
              </div>
              <h2 style={{ fontSize: '2.2rem', margin: 0, color: 'white' }}>🎯 Study Goals & Grades</h2>
            </div>

            <div style={{ marginBottom: '30px' }}>
              <h3 style={{ color: 'white', marginBottom: '20px', fontSize: '1.3rem' }}>What are your study group goals?</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px', marginBottom: '30px' }}>
                {[
                  'Get a good grade',
                  'Find social connections', 
                  'Learn the material better',
                  'Have resources to ask questions',
                  'Get info from missed class lectures',
                  'Test prep',
                  'Other'
                ].map(goal => (
                  <button key={goal} style={{
                    padding: '20px',
                    background: 'transparent',
                    border: '2px solid #fff',
                    borderRadius: '15px',
                    color: 'white',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: '500',
                    transition: 'all 0.3s ease',
                    textAlign: 'left'
                  }}>
                    {goal}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '15px', color: 'white', fontSize: '1.1rem', fontWeight: 'bold' }}>What is your target grade in the class?</label>
                <select style={{
                  width: '100%',
                  padding: '15px',
                  background: 'black',
                  border: '2px solid #fff',
                  borderRadius: '10px',
                  color: 'white',
                  fontSize: '16px'
                }}>
                  <option>A</option>
                  <option>A-</option>
                  <option>B+</option>
                  <option>B</option>
                  <option>B-</option>
                  <option>C+</option>
                  <option>C</option>
                  <option>C-</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '15px', color: 'white', fontSize: '1.1rem', fontWeight: 'bold' }}>What is your average grade in similar classes?</label>
                <select style={{
                  width: '100%',
                  padding: '15px',
                  background: 'black',
                  border: '2px solid #fff',
                  borderRadius: '10px',
                  color: 'white',
                  fontSize: '16px'
                }}>
                  <option>A</option>
                  <option>A-</option>
                  <option>B+</option>
                  <option>B</option>
                  <option>B-</option>
                  <option>C+</option>
                  <option>C</option>
                  <option>C-</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Step 3: Availability */}
          <div style={{ 
            background: 'black', 
            padding: '50px', 
            borderRadius: '25px', 
            marginBottom: '40px',
            border: '2px solid #fff'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px' }}>
              <div style={{
                width: '50px',
                height: '50px',
                background: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '20px',
                color: 'black',
                fontSize: '20px',
                fontWeight: 'bold'
              }}>
                3
              </div>
              <h2 style={{ fontSize: '2.2rem', margin: 0, color: 'white' }}>📅 Study Availability</h2>
            </div>

            <div style={{ marginBottom: '30px' }}>
              <p style={{ color: '#ccc', fontSize: '1.1rem', marginBottom: '20px' }}>
                Choose how you'd like to set your availability:
              </p>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '30px' }}>
                <button style={{
                  padding: '20px',
                  background: 'transparent',
                  border: '2px solid #fff',
                  borderRadius: '15px',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: '500',
                  textAlign: 'center'
                }}>
                  📷 Upload Calendar Image
                </button>
                <button style={{
                  padding: '20px',
                  background: 'transparent',
                  border: '2px solid #fff',
                  borderRadius: '15px',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: '500',
                  textAlign: 'center'
                }}>
                  🔗 Sync Google Calendar
                </button>
                <button style={{
                  padding: '20px',
                  background: 'transparent',
                  border: '2px solid #fff',
                  borderRadius: '15px',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: '500',
                  textAlign: 'center'
                }}>
                  📅 Enter Manually
                </button>
              </div>

              {/* Calendar Grid */}
              <div style={{ background: '#111', padding: '30px', borderRadius: '15px', border: '2px solid #fff' }}>
                <h4 style={{ color: 'white', marginBottom: '20px', textAlign: 'center' }}>Select your available study times:</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '8px' }}>
                  {/* Header row */}
                  <div style={{ padding: '10px', textAlign: 'center', fontWeight: 'bold', color: 'white' }}>Time</div>
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <div key={day} style={{ padding: '10px', textAlign: 'center', fontWeight: 'bold', color: 'white' }}>{day}</div>
                  ))}
                  
                  {/* Time slots */}
                  {['9AM', '12PM', '3PM', '6PM', '9PM'].map(time => (
                    <React.Fragment key={time}>
                      <div style={{ padding: '10px', textAlign: 'center', color: 'white', fontWeight: '500' }}>{time}</div>
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                        <button key={`${day}-${time}`} style={{
                          padding: '8px',
                          background: 'transparent',
                          border: '2px solid #fff',
                          borderRadius: '8px',
                          color: 'white',
                          cursor: 'pointer',
                          fontSize: '12px',
                          transition: 'all 0.3s ease'
                        }}>
                          ✓
                        </button>
                      ))}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <button onClick={handleCompleteOnboarding} style={{
              background: 'white',
              color: 'black',
              padding: '25px 50px',
              border: 'none',
              borderRadius: '30px',
              fontSize: '1.3rem',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}>
              ✨ Complete Setup
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Matching Page
  if (currentPage === 'matching') {
    return (
      <div style={{
        background: 'black',
        minHeight: '100vh',
        color: 'white',
        fontFamily: 'Arial, sans-serif'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '30px 50px',
          borderBottom: '2px solid #fff'
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{
              width: '50px',
              height: '50px',
              background: 'white',
              borderRadius: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '15px'
            }}>
              <span style={{ color: 'black', fontWeight: 'bold', fontSize: '24px' }}>C</span>
            </div>
            <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>Class Connect</h1>
          </div>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <button onClick={handleCreateGroup} style={{
              background: 'transparent',
              color: 'white',
              padding: '12px 24px',
              border: '2px solid #fff',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '500'
            }}>
              Create Group
            </button>
            <button onClick={handleBackToLanding} style={{
              background: 'transparent',
              color: 'white',
              padding: '12px 24px',
              border: '2px solid #fff',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '500'
            }}>
              Logout
            </button>
          </div>
        </div>

        {/* Matching Content */}
        <div style={{ padding: '60px 50px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h1 style={{ fontSize: '3.5rem', marginBottom: '20px', fontWeight: 'bold' }}>Your Study Matches</h1>
            <p style={{ fontSize: '1.3rem', color: '#ccc' }}>Find students with similar goals and schedules</p>
          </div>

          {/* Best Matches */}
          <div style={{ marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '30px', fontWeight: 'bold' }}>⭐ Best Matches</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
              {[
                {
                  name: 'Sarah Johnson',
                  class: 'Biology 101',
                  goal: 'Get a good grade',
                  targetGrade: 'A',
                  availability: 'Mon, Wed, Fri 2-4 PM',
                  contact: 'sarah.j@university.edu'
                },
                {
                  name: 'Mike Chen',
                  class: 'Biology 101',
                  goal: 'Test prep',
                  targetGrade: 'A',
                  availability: 'Tue, Thu 3-5 PM',
                  contact: 'mike.c@university.edu'
                }
              ].map((match, index) => (
                <div key={index} style={{
                  background: 'black',
                  border: '2px solid #fff',
                  borderRadius: '20px',
                  padding: '30px'
                }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', fontWeight: 'bold' }}>{match.name}</h3>
                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ marginBottom: '8px' }}><strong>Class:</strong> {match.class}</div>
                    <div style={{ marginBottom: '8px' }}><strong>Goal:</strong> {match.goal}</div>
                    <div style={{ marginBottom: '8px' }}><strong>Target Grade:</strong> {match.targetGrade}</div>
                    <div style={{ marginBottom: '8px' }}><strong>Available:</strong> {match.availability}</div>
                    <div><strong>Contact:</strong> {match.contact}</div>
                  </div>
                  <button style={{
                    background: 'white',
                    color: 'black',
                    padding: '12px 24px',
                    border: 'none',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: 'bold'
                  }}>
                    Connect
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Possible Matches */}
          <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '30px', fontWeight: 'bold' }}>🤝 Possible Matches</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
              {[
                {
                  name: 'Emily Rodriguez',
                  class: 'Biology 101',
                  goal: 'Learn the material better',
                  targetGrade: 'B+',
                  availability: 'Mon, Wed 1-3 PM',
                  contact: 'emily.r@university.edu'
                },
                {
                  name: 'Alex Kim',
                  class: 'Biology 101',
                  goal: 'Social learning',
                  targetGrade: 'A-',
                  availability: 'Fri 2-4 PM',
                  contact: 'alex.k@university.edu'
                }
              ].map((match, index) => (
                <div key={index} style={{
                  background: 'black',
                  border: '2px solid #666',
                  borderRadius: '20px',
                  padding: '30px'
                }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', fontWeight: 'bold' }}>{match.name}</h3>
                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ marginBottom: '8px' }}><strong>Class:</strong> {match.class}</div>
                    <div style={{ marginBottom: '8px' }}><strong>Goal:</strong> {match.goal}</div>
                    <div style={{ marginBottom: '8px' }}><strong>Target Grade:</strong> {match.targetGrade}</div>
                    <div style={{ marginBottom: '8px' }}><strong>Available:</strong> {match.availability}</div>
                    <div><strong>Contact:</strong> {match.contact}</div>
                  </div>
                  <button style={{
                    background: 'transparent',
                    color: 'white',
                    padding: '12px 24px',
                    border: '2px solid #fff',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: '500'
                  }}>
                    Connect
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Study Groups Page
  if (currentPage === 'groups') {
  return (
      <div style={{
        background: 'black',
        minHeight: '100vh',
        color: 'white',
        fontFamily: 'Arial, sans-serif'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '30px 50px',
          borderBottom: '2px solid #fff'
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{
              width: '50px',
              height: '50px',
              background: 'white',
              borderRadius: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '15px'
            }}>
              <span style={{ color: 'black', fontWeight: 'bold', fontSize: '24px' }}>C</span>
            </div>
            <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>Class Connect</h1>
          </div>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <button onClick={handleBackToMatching} style={{
              background: 'transparent',
              color: 'white',
              padding: '12px 24px',
              border: '2px solid #fff',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '500'
            }}>
              Find Matches
            </button>
            <button onClick={handleBackToLanding} style={{
              background: 'transparent',
              color: 'white',
              padding: '12px 24px',
              border: '2px solid #fff',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '500'
            }}>
              Logout
            </button>
          </div>
        </div>

        {/* Groups Content */}
        <div style={{ padding: '60px 50px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px' }}>
            <div>
              <h1 style={{ fontSize: '3.5rem', margin: '0 0 15px 0', fontWeight: 'bold' }}>Study Groups</h1>
              <p style={{ color: '#ccc', fontSize: '1.3rem', margin: 0 }}>Manage your study groups and sessions</p>
            </div>
            <button style={{
              background: 'white',
              color: 'black',
              padding: '20px 40px',
              border: 'none',
              borderRadius: '30px',
              cursor: 'pointer',
              fontSize: '1.2rem',
              fontWeight: 'bold'
            }}>
              + Create Group
            </button>
          </div>

          {/* Groups Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '40px' }}>
            {[
              {
                name: 'Biology 101 Study Group',
                description: 'Weekly study sessions for Biology 101 midterm preparation',
                class: 'Biology 101',
                members: 3,
                nextSession: 'Monday, Jan 15 at 2:00 PM',
                topic: 'Cell Biology Review',
                location: 'Library Room 201'
              },
              {
                name: 'Chemistry Study Squad',
                description: 'Advanced chemistry problem solving and lab preparation',
                class: 'Chemistry 201',
                members: 4,
                nextSession: 'Tuesday, Jan 16 at 3:00 PM',
                topic: 'Organic Chemistry Mechanisms',
                location: 'Chemistry Lab 3'
              }
            ].map((group, index) => (
              <div key={index} style={{
                background: 'black',
                border: '2px solid #fff',
                borderRadius: '25px',
                padding: '40px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '25px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.8rem', margin: '0 0 15px 0', color: 'white', fontWeight: 'bold' }}>{group.name}</h3>
                    <p style={{ color: '#ccc', margin: '0 0 20px 0', fontSize: '1.1rem' }}>{group.description}</p>
                    <div style={{ display: 'flex', gap: '25px', color: '#ccc', fontSize: '16px' }}>
                      <span>📚 {group.class}</span>
                      <span>👥 {group.members} members</span>
                    </div>
                  </div>
                  <button style={{
                    background: 'transparent',
                    color: '#ff6b6b',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '24px'
                  }}>
                    ⚙️
                  </button>
                </div>

                {/* Next Session */}
                <div style={{
                  background: '#111',
                  border: '2px solid #fff',
                  borderRadius: '15px',
                  padding: '25px',
                  marginBottom: '25px'
                }}>
                  <h4 style={{ color: 'white', margin: '0 0 15px 0', fontSize: '16px', fontWeight: 'bold' }}>📅 Next Session</h4>
                  <div style={{ color: 'white' }}>
                    <div style={{ fontWeight: 'bold', marginBottom: '8px', fontSize: '1.1rem' }}>{group.topic}</div>
                    <div style={{ fontSize: '16px', color: '#ccc', marginBottom: '5px' }}>{group.nextSession}</div>
                    <div style={{ fontSize: '16px', color: '#ccc' }}>📍 {group.location}</div>
                  </div>
                </div>

                {/* Schedule */}
                <div style={{ marginBottom: '25px' }}>
                  <h4 style={{ color: 'white', margin: '0 0 15px 0', fontSize: '16px', fontWeight: 'bold' }}>Regular Schedule</h4>
                  <div style={{ fontSize: '16px', color: '#ccc' }}>
                    <div style={{ marginBottom: '8px' }}>🕐 Monday 2:00 PM - Library Room 201</div>
                    <div style={{ marginBottom: '8px' }}>🕐 Wednesday 2:00 PM - Library Room 201</div>
                    <div>🕐 Friday 2:00 PM - Library Room 201</div>
                  </div>
                </div>

                {/* Members */}
                <div style={{ marginBottom: '25px' }}>
                  <h4 style={{ color: 'white', margin: '0 0 15px 0', fontSize: '16px', fontWeight: 'bold' }}>Members</h4>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    {['Sarah J', 'Mike C', 'Emily R', 'You'].map((member, i) => (
                      <div key={i} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '8px 15px',
                        background: '#111',
                        border: '2px solid #fff',
                        borderRadius: '20px',
                        fontSize: '14px',
                        fontWeight: '500'
                      }}>
                        <div style={{
                          width: '24px',
                          height: '24px',
                          background: 'white',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '12px',
                          color: 'black',
                          fontWeight: 'bold'
                        }}>
                          {member.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span style={{ color: 'white' }}>{member}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '15px' }}>
                  <button style={{
                    flex: 1,
                    background: 'white',
                    color: 'black',
                    padding: '15px',
                    border: 'none',
                    borderRadius: '15px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: 'bold'
                  }}>
                    💬 Chat
                  </button>
                  <button style={{
                    flex: 1,
                    background: 'transparent',
                    color: 'white',
                    padding: '15px',
                    border: '2px solid #fff',
                    borderRadius: '15px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: 'bold'
                  }}>
                    📅 Schedule
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '30px',
            marginTop: '60px'
          }}>
            <div style={{ textAlign: 'center', padding: '40px', background: 'black', borderRadius: '25px', border: '2px solid #fff' }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>👥</div>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '10px', color: 'white' }}>7</div>
              <div style={{ color: '#ccc', fontSize: '1.1rem' }}>Total Members</div>
            </div>
            <div style={{ textAlign: 'center', padding: '40px', background: 'black', borderRadius: '25px', border: '2px solid #fff' }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>📅</div>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '10px', color: 'white' }}>6</div>
              <div style={{ color: '#ccc', fontSize: '1.1rem' }}>Weekly Sessions</div>
            </div>
            <div style={{ textAlign: 'center', padding: '40px', background: 'black', borderRadius: '25px', border: '2px solid #fff' }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>📚</div>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '10px', color: 'white' }}>2</div>
              <div style={{ color: '#ccc', fontSize: '1.1rem' }}>Classes Covered</div>
            </div>
          </div>
        </div>
    </div>
  )
  }

  return null
}

export default App