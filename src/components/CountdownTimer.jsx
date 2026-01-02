import { useState, useEffect } from 'react';
import AnimatedSection from './AnimatedSection';

const CountdownTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const target = new Date(targetDate);
      const difference = target - now;

      if (difference > 0) {
        // Calculate total days
        const totalDays = Math.floor(difference / (1000 * 60 * 60 * 24));
        
        // Calculate months and remaining days
        const months = Math.floor(totalDays / 30);
        const days = totalDays % 30;
        
        // Calculate hours, minutes, seconds
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ months, days, hours, minutes, seconds });
      } else {
        setTimeLeft({ months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const TimeUnit = ({ value, label }) => (
    <div className="single-countdown">
      <h2>{String(value).padStart(2, '0')}</h2>
      <p>{label}</p>
    </div>
  );

  return (
    <div className="countdown-up-area">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-12 col-md-3">
            <AnimatedSection>
              <div className="countdown-content-text mb-100">
                <h6>Event Date</h6>
                <h4>Count Every Second Until the Event</h4>
              </div>
            </AnimatedSection>
          </div>

          <div className="col-12 col-md-9">
            <AnimatedSection>
              <div className="countdown-timer mb-100">
                <div id="clock" className="countdown-display">
                  <TimeUnit value={timeLeft.months} label="Months" />
                  <TimeUnit value={timeLeft.days} label="Days" />
                  <TimeUnit value={timeLeft.hours} label="Hours" />
                  <TimeUnit value={timeLeft.minutes} label="Minutes" />
                  <TimeUnit value={timeLeft.seconds} label="Seconds" />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountdownTimer;
