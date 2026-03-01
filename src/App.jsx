import React, { useState, useEffect, useRef } from 'react';
import './index.css';
import { getRoast, getDatingScore, getFlagsAnalysis } from './api/roastMe';
import confetti from 'canvas-confetti';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    interests: '',
    relationshipStatus: '',
    lastHeartbreak: '',
    bestiesCount: '',
    biggestRedFlag: '',
    relationshipYears: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState(null);
  const [intensity, setIntensity] = useState(3);
  const [selectedPersona, setSelectedPersona] = useState('comedian');
  const [history, setHistory] = useState([]);
  const [loadingText, setLoadingText] = useState('💔 AI is judging your life choices...');
  const [showTips, setShowTips] = useState(false);
  const formRef = useRef(null);

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('heartbreaker-history');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const validateForm = () => {
    const errors = [];
    if (!formData.name.trim()) {
      errors.push('name');
    }
    if (!formData.age.trim()) {
      errors.push('age');
    }
    
    if (errors.length > 0) {
      // Shake the invalid fields
      errors.forEach(field => {
        const element = document.getElementById(field);
        if (element) {
          element.classList.add('shake');
          setTimeout(() => element.classList.remove('shake'), 500);
        }
      });
      return false;
    }
    
    // Age gate
    const age = parseInt(formData.age);
    if (age < 18) {
      setResults({ ageGate: true });
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    setError('');
    setResults(null);
    
    try {
      // Get persona-specific prompt
      const personaPrompts = {
        bestie: 'respond as a sassy supportive best friend',
        comedian: 'respond as a stand-up roast comedian on stage',
        therapist: 'respond as a sarcastic therapist analyzing their trauma',
        coach: 'respond as an elite no-BS dating coach'
      };
      
      const intensityText = {
        1: 'be playful and light',
        2: 'be gently teasing',
        3: 'be balanced and honest',
        4: 'be brutally honest',
        5: 'be absolutely devastating'
      };
      
      // Run all three API calls in parallel
      const [roastText, scoreData, flagsData] = await Promise.all([
        getRoast({
          ...formData,
          intensity: intensity,
          persona: personaPrompts[selectedPersona],
          intensityLevel: intensityText[intensity]
        }),
        getDatingScore(formData),
        getFlagsAnalysis(formData)
      ]);
      
      const newResults = {
        roast: roastText,
        score: scoreData,
        flags: flagsData
      };
      
      setResults(newResults);
      
      // Update browser title
      document.title = `💔 ${formData.name} got destroyed — Heartbreaker`;
      
      // Trigger confetti or broken hearts based on score
      if (scoreData.databilityScore >= 70) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } else {
        // Create broken hearts animation for low scores
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
        
        function randomInRange(min, max) {
          return Math.random() * (max - min) + min;
        }
        
        const interval = setInterval(function() {
          const timeLeft = animationEnd - Date.now();
          
          if (timeLeft <= 0) {
            return clearInterval(interval);
          }
          
          const particleCount = 50 * (timeLeft / duration);
          
          // Since we can't use emoji directly in confetti, we'll use red particles
          confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
          }));
          confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
          }));
        }, 250);
      }
      
      // Save to history
      const historyEntry = {
        name: formData.name,
        score: scoreData.databilityScore,
        archetypeTitle: scoreData.archetypeTitle,
        archetypeEmoji: scoreData.archetypeEmoji,
        firstLineOfRoast: roastText.split('\n')[0],
        timestamp: Date.now(),
        formData: { ...formData }
      };
      
      const updatedHistory = [historyEntry, ...history.slice(0, 4)];
      setHistory(updatedHistory);
      localStorage.setItem('heartbreaker-history', JSON.stringify(updatedHistory));
      
    } catch (error) {
      const errorMessages = [
        "The AI caught feelings and had to take a break 💔",
        "Our roast chef is crying in the corner. Try again.",
        "Error 404: Your datability could not be computed 🫠",
        "The AI ghosted you. Peak irony."
      ];
      setError(errorMessages[Math.floor(Math.random() * errorMessages.length)]);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    const card = document.querySelector('.card');
    if (card) {
      card.classList.add('wipe-out');
      setTimeout(() => {
        setFormData({
          name: '',
          age: '',
          interests: '',
          relationshipStatus: '',
          lastHeartbreak: '',
          bestiesCount: '',
          biggestRedFlag: '',
          relationshipYears: ''
        });
        setResults(null);
        setError('');
        setIntensity(3);
        setSelectedPersona('comedian');
        document.title = '💔 HEARTBREAKER 💔';
        card.classList.remove('wipe-out');
      }, 500);
    }
  };
  
  const reRoast = (historyEntry) => {
    setFormData(historyEntry.formData);
    setResults(null);
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const shareResults = () => {
    const text = `I got roasted by Heartbreaker AI 💔 My dating score: ${results.score.databilityScore}/100. Archetype: ${results.score.archetypeEmoji} ${results.score.archetypeTitle}. Try it → [url] #HeartbreakerApp`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Heartbreaker Results',
        text: text
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(text);
      alert('Results copied to clipboard!');
    }
  };
  
  const isFormValid = formData.name && 
                     formData.age && 
                     formData.interests && 
                     formData.relationshipStatus && 
                     formData.lastHeartbreak && 
                     formData.bestiesCount && 
                     formData.biggestRedFlag && 
                     formData.relationshipYears;

  return (
    <div className="container">
      <header className="header">
        <h1 className="title">💔 HEARTBREAKER 💔</h1>
        <p className="subtitle">Get brutally roasted by AI and level up your dating game</p>
      </header>

      <div className="card">
        <form ref={formRef} onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="name">
              What's your name?
            </label>
            <input
              className="form-input"
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name so we know who to roast..."
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="age">
              What's your age?
            </label>
            <input
              className="form-input"
              id="age"
              name="age"
              type="number"
              value={formData.age}
              onChange={handleChange}
              placeholder="Enter your age..."
              min="18"
              max="100"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="interests">
              Tell us about your interests and work
            </label>
            <textarea
              className="form-textarea"
              id="interests"
              name="interests"
              value={formData.interests}
              onChange={handleChange}
              placeholder="Describe your hobbies, passions, what you do for work, and what makes you interesting. The more details, the better the roast!"
              required
            />
          </div>

          {/* Intensity Slider */}
          <div className="intensity-slider">
            <div className="slider-label">
              <span>Soft Tease 😊</span>
              <span>Roast Intensity: {intensity}/5</span>
              <span>NUCLEAR ☢️</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              value={intensity}
              onChange={(e) => setIntensity(parseInt(e.target.value))}
              className="slider"
            />
          </div>

          {/* AI Persona Cards */}
          <div className="persona-cards">
            <div 
              className={`persona-card ${selectedPersona === 'bestie' ? 'selected' : ''}`}
              onClick={() => setSelectedPersona('bestie')}
            >
              <span className="persona-emoji">💅</span>
              <div className="persona-title">Bestie Mode</div>
              <div className="persona-desc">Your honest bestie who loves you but won't lie</div>
            </div>
            <div 
              className={`persona-card ${selectedPersona === 'comedian' ? 'selected' : ''}`}
              onClick={() => setSelectedPersona('comedian')}
            >
              <span className="persona-emoji">🎤</span>
              <div className="persona-title">Comedian Mode</div>
              <div className="persona-desc">Pure stand-up roast, no mercy</div>
            </div>
            <div 
              className={`persona-card ${selectedPersona === 'therapist' ? 'selected' : ''}`}
              onClick={() => setSelectedPersona('therapist')}
            >
              <span className="persona-emoji">🧘</span>
              <div className="persona-title">Therapist Mode</div>
              <div className="persona-desc">Diagnoses your relationship trauma with sarcasm</div>
            </div>
            <div 
              className={`persona-card ${selectedPersona === 'coach' ? 'selected' : ''}`}
              onClick={() => setSelectedPersona('coach')}
            >
              <span className="persona-emoji">👑</span>
              <div className="persona-title">Coach Mode</div>
              <div className="persona-desc">Elite dating coach, tough love only</div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="relationshipStatus">
              Current Relationship Status
            </label>
            <select
              className="form-select"
              id="relationshipStatus"
              name="relationshipStatus"
              value={formData.relationshipStatus}
              onChange={handleChange}
              required
            >
              <option value="">Select your status...</option>
              <option value="single">Single and ready to mingle</option>
              <option value="talking">Talking to someone</option>
              <option value="complicated">It's complicated</option>
              <option value="committed">In a committed relationship</option>
              <option value="married">Married</option>
              <option value="divorced">Divorced</option>
              <option value="widowed">Widowed</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="lastHeartbreak">
              When was your last heartbreak?
            </label>
            <select
              className="form-select"
              id="lastHeartbreak"
              name="lastHeartbreak"
              value={formData.lastHeartbreak}
              onChange={handleChange}
              required
            >
              <option value="">Select timeframe...</option>
              <option value="never">Never been heartbroken (lucky you!)</option>
              <option value="this-month">This month</option>
              <option value="last-3-months">Last 3 months</option>
              <option value="last-6-months">Last 6 months</option>
              <option value="last-year">Last year</option>
              <option value="1-2-years">1-2 years ago</option>
              <option value="more-than-2-years">More than 2 years ago</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="bestiesCount">
              How many besties do you have?
            </label>
            <select
              className="form-select"
              id="bestiesCount"
              name="bestiesCount"
              value={formData.bestiesCount}
              onChange={handleChange}
              required
            >
              <option value="">Select number...</option>
              <option value="0">0 (lonely much?)</option>
              <option value="1">1 (quality over quantity)</option>
              <option value="2-3">2-3 (solid squad)</option>
              <option value="4-5">4-5 (popular are we?)</option>
              <option value="6+">6+ (social butterfly)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="biggestRedFlag">
              What's your biggest red flag in relationships?
            </label>
            <textarea
              className="form-textarea"
              id="biggestRedFlag"
              name="biggestRedFlag"
              value={formData.biggestRedFlag}
              onChange={handleChange}
              placeholder="Be honest... we all have them. Maybe you're too clingy, emotionally unavailable, or still obsessed with your ex..."
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="relationshipYears">
              How long was your longest relationship?
            </label>
            <select
              className="form-select"
              id="relationshipYears"
              name="relationshipYears"
              value={formData.relationshipYears}
              onChange={handleChange}
              required
            >
              <option value="">Select duration...</option>
              <option value="never">Never been in a relationship</option>
              <option value="less-than-6-months">Less than 6 months</option>
              <option value="6-months-to-1-year">6 months to 1 year</option>
              <option value="1-2-years">1-2 years</option>
              <option value="2-5-years">2-5 years</option>
              <option value="5-10-years">5-10 years</option>
              <option value="more-than-10-years">More than 10 years</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn btn-roast"
            disabled={!isFormValid || loading}
            style={{ marginTop: '3rem' }}
          >
            <span className="fire-emoji">🔥</span>
            {loading ? 'ROASTING...' : 'ROAST ME'}
            <span className="fire-emoji">🔥</span>
          </button>
        </form>
      </div>

      {/* Age Gate */}
      {results?.ageGate && (
        <div className="age-gate">
          <h3>You're too young to be getting roasted</h3>
          <p>Go touch grass. 🌿</p>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="card">
          <div className="loading">
            <div className="loading-ekg">
              <div className="ekg-line"></div>
              <div className="ekg-beat"></div>
            </div>
            <div className="loading-text">{loadingText}</div>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="error">
          {error}
        </div>
      )}

      {/* Results */}
      {results && !results.ageGate && (
        <>
          {/* Roast Result */}
          <div className="result-card">
            <h2 className="result-title">💔 YOUR BRUTAL ROAST 💔</h2>
            <div className="result-content">
              {results.roast.split('\n').map((line, index) => (
                <div key={index} className="roast-section">
                  {line}
                </div>
              ))}
            </div>
          </div>

          {/* Score Card */}
          {results.score && (
            <div className="score-card" id="score-card">
              <div className="score-gauge">
                <div className="score-circle">
                  <div className="score-value">{results.score.databilityScore}</div>
                </div>
              </div>
              <div className="archetype">
                <div className="archetype-emoji">{results.score.archetypeEmoji}</div>
                <div className="archetype-title">{results.score.archetypeTitle}</div>
              </div>
              <div className="stats-grid">
                <div className="stat-pill">
                  <div className="stat-label">Love Language</div>
                  <div className="stat-value">{results.score.loveLanguage}</div>
                </div>
                <div className="stat-pill">
                  <div className="stat-label">Vibe Check</div>
                  <div className="stat-value">{results.score.vibeCheck}</div>
                </div>
                <div className="stat-pill">
                  <div className="stat-label">Red Flag Level</div>
                  <div className="stat-value">{results.score.redFlagLevel}</div>
                </div>
                <div className="stat-pill">
                  <div className="stat-label">Green Flag</div>
                  <div className="stat-value">{results.score.greenFlag}</div>
                </div>
              </div>
              <div className="manifesto">
                "Your Dating Manifesto: {results.score.manifesto}"
              </div>
              <div className="share-buttons">
                <button className="btn-share" onClick={shareResults}>
                  📤 Share My Results
                </button>
              </div>
            </div>
          )}

          {/* Flags Analysis */}
          {results.flags && (
            <div className="flags-container">
              <div className="flags-column red-flags">
                <div className="flags-title">
                  🚩 Red Flags
                </div>
                {results.flags.redFlags.map((flag, index) => (
                  <span key={index} className="flag-badge red-flag">
                    {flag}
                  </span>
                ))}
              </div>
              <div className="flags-column green-flags">
                <div className="flags-title">
                  ✅ Green Flags
                </div>
                {results.flags.greenFlags.map((flag, index) => (
                  <span key={index} className="flag-badge green-flag">
                    {flag}
                  </span>
                ))}
              </div>
              <div className="verdict">
                {results.flags.overallVerdict}
              </div>
              <div className="swipe-result">
                Would AI Swipe Right? 👉 
                <span className={results.flags.wouldSwipeRight ? 'swipe-yes' : 'swipe-no'}>
                  {results.flags.wouldSwipeRight ? '❤️ YES' : '❌ NO'}
                </span>
              </div>
            </div>
          )}

          {/* Dating Tips Accordion */}
          {results.flags?.datingTips && (
            <div className="tips-accordion">
              <div className="tips-header" onClick={() => setShowTips(!showTips)}>
                <span>💡 How to Level Up</span>
                <span>{showTips ? '▼' : '▶'}</span>
              </div>
              <div className={`tips-content ${showTips ? 'open' : ''}`}>
                <ul className="tips-list">
                  {results.flags.datingTips.map((tip, index) => (
                    <li key={index}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Reset Button */}
          <button className="btn-reset" onClick={resetForm}>
            Roast Someone Else 🔄
          </button>
        </>
      )}

      {/* History Section */}
      {history.length > 0 && (
        <div className="history-section">
          <h2 className="history-title">Recent Roasts</h2>
          <div className="history-list">
            {history.map((entry, index) => (
              <div key={index} className="history-card">
                <div className="history-info">
                  <div className="history-name">{entry.name}</div>
                  <div className="history-archetype">
                    {entry.archetypeEmoji} {entry.archetypeTitle}
                  </div>
                  <div className="history-roast">"{entry.firstLineOfRoast}"</div>
                </div>
                <div className="history-meta">
                  <div className="history-score">{entry.score}/100</div>
                  <div className="history-time">
                    {Math.floor((Date.now() - entry.timestamp) / 60000)} mins ago
                  </div>
                  <button className="btn-re-roast" onClick={() => reRoast(entry)}>
                    🔁 Re-roast
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
