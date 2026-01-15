import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import './App.css';

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every second
  useEffect(() => {
    const timerId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Cleanup interval on component unmount
    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="app-container">
      <div className="clock-card">
        <h1>Dynamic Digital Clock</h1>
        
        <div className="time-display">
          {/* Time Section */}
          <p className="time">
            {format(currentTime, 'hh:mm:ss a')}
          </p>
          
          {/* Date Section */}
          <p className="date">
            {format(currentTime, 'EEEE, MMMM do, yyyy')}
          </p>
        </div>
        
        <div className="clock-info">
          <p>Timezone: {Intl.DateTimeFormat().resolvedOptions().timeZone}</p>
          <p>Real-time updates every second</p>
        </div>
      </div>
    </div>
  );
}

export default App;