import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate
} from 'react-router-dom';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import './App.css';

// Image URLs for menu page only
const MEAL_IMAGES = {
  "Pasta Alfredo": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
  "Caesar Salad": "https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&w=400&q=80",
  "Minestrone Soup": "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80",
  "Chicken Biryani": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
  "Paneer Butter Masala": "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&fit=crop&w=400&q=80",
  "Naan": "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80",
  "Fish Tacos": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
  "Veg Quesadilla": "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80",
  "Corn Salad": "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=400&q=80",
  "Beef Lasagna": "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80",
  "Garlic Bread": "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=400&q=80",
  "Greek Salad": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
  "Pizza Margherita": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
  "Calzone": "https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&w=400&q=80",
  "Tomato Soup": "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80",
  "Dim Sum": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
  "Fried Rice": "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=400&q=80",
  "Spring Rolls": "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80",
  "Roast Chicken": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
  "Mashed Potatoes": "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=400&q=80"
};

const WEEKLY_MENU = {
  Monday: ['Pasta Alfredo', 'Caesar Salad', 'Minestrone Soup'],
  Tuesday: ['Chicken Biryani', 'Paneer Butter Masala', 'Naan'],
  Wednesday: ['Fish Tacos', 'Veg Quesadilla', 'Corn Salad'],
  Thursday: ['Beef Lasagna', 'Garlic Bread', 'Greek Salad'],
  Friday: ['Pizza Margherita', 'Calzone', 'Tomato Soup'],
  Saturday: ['Dim Sum', 'Fried Rice', 'Spring Rolls'],
  Sunday: ['Roast Chicken', 'Mashed Potatoes', 'Caesar Salad'],
};

const DAYS = Object.keys(WEEKLY_MENU);
const COLORS = ['#00C49F', '#FFBB28', '#FF8042'];

function NavigationBar({ currentDay, setSelectedDay }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleMenuClick = () => {
    setSelectedDay(currentDay);
    navigate('/menu');
  };

  return (
    <nav className="navbar">
      <div className="nav-links">
        {/* Ordered: Menu, Feedback, Analytics */}
        <button
          className={location.pathname === '/menu' ? 'active' : ''}
          onClick={handleMenuClick}
          type="button"
        >
          Menu
        </button>
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
          Feedback
        </Link>
        <Link
          to="/analytics"
          className={location.pathname === '/analytics' ? 'active' : ''}
        >
          Analytics
        </Link>
      </div>
      <div className="menu-of-day-bar">
        {DAYS.map((day) => (
          <span
            key={day}
            className={`menu-day ${day === currentDay ? 'current-day' : ''}`}
            onClick={() => setSelectedDay(day)}
            style={{
              cursor: 'pointer',
              margin: '0 8px',
              fontWeight: day === currentDay ? 'bold' : 'normal',
            }}
          >
            {day}
          </span>
        ))}
      </div>
    </nav>
  );
}

// MealItem with image (used ONLY in Menu page and MenuOfDay in menu view)
function MealItem({ name }) {
  const imageUrl = MEAL_IMAGES[name] || "https://via.placeholder.com/80?text=No+Image";
  return (
    <li className="meal-item">
      <img src={imageUrl} alt={name} className="meal-image" />
      <span className="meal-name">{name}</span>
    </li>
  );
}

// MealItem without image (just name) used in Feedback page
function MealNameItem({ name }) {
  return (
    <li className="meal-name-item">
      <span className="meal-name">{name}</span>
    </li>
  );
}

function MenuOfDay({ selectedDay, showImages = true }) {
  return (
    <div className="menu-card">
      <h2>Today's Menu ({selectedDay})</h2>
      <ul className={showImages ? "menu-list" : "menu-list name-only-list"}>
        {WEEKLY_MENU[selectedDay].map((dish) =>
          showImages ? (
            <MealItem key={dish} name={dish} />
          ) : (
            <MealNameItem key={dish} name={dish} />
          )
        )}
      </ul>
    </div>
  );
}

function FeedbackPage({ selectedDay }) {
  const [generalRating, setGeneralRating] = useState('');
  const [dishFeedback, setDishFeedback] = useState({
    dishName: '',
    rating: '',
    comment: '',
  });
  const [message, setMessage] = useState('');

  return (
    <div className="page-container feedback-page">
      {/* Show menu with names only in feedback page */}
      <MenuOfDay selectedDay={selectedDay} showImages={false} />

      <div className="feedback-section">
        <div className="feedback-card overall-feedback">
          <h2>🥗 Overall Food Quality</h2>
          <form
            className="feedback-form"
            onSubmit={async (e) => {
              e.preventDefault();
              try {
                const response = await fetch('http://localhost:5000/api/feedback/general', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ rating: generalRating }),
                });
                const text = await response.text();
                setMessage(text);
                setGeneralRating(''); // Clear after submit
              } catch {
                setMessage('Submission Failed');
              }
            }}
          >
            <label>
              How do you rate today's food? <span title="Great, OK, or Bad">(?)</span>
            </label>
            <select
              value={generalRating}
              onChange={(e) => setGeneralRating(e.target.value)}
              required
              className="feedback-select"
            >
              <option value="">Select</option>
              <option value="Good">Good 😊</option>
              <option value="Average">Average 😐</option>
              <option value="Bad">Bad 😞</option>
            </select>
            <button type="submit">Submit Overall Feedback</button>
          </form>
        </div>

        <div className="feedback-card specific-feedback">
          <h2>🍽️ Dish Feedback</h2>
          <form
            className="feedback-form"
            onSubmit={async (e) => {
              e.preventDefault();
              try {
                const response = await fetch('http://localhost:5000/api/feedback/specific', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(dishFeedback),
                });
                const text = await response.text();
                setMessage(text);
                setDishFeedback({ dishName: '', rating: '', comment: '' });
              } catch {
                setMessage('Submission Failed');
              }
            }}
          >
            <label>Dish Name</label>
            <input
              type="text"
              placeholder="e.g. Pizza Margherita"
              value={dishFeedback.dishName}
              onChange={(e) =>
                setDishFeedback({ ...dishFeedback, dishName: e.target.value })
              }
              required
              list="dishes"
              className="feedback-input"
            />
            <datalist id="dishes">
              {WEEKLY_MENU[selectedDay].map((dish) => (
                <option key={dish} value={dish} />
              ))}
            </datalist>

            <label>Rating</label>
            <select
              value={dishFeedback.rating}
              onChange={(e) =>
                setDishFeedback({ ...dishFeedback, rating: e.target.value })
              }
              required
              className="feedback-select"
            >
              <option value="">Select Rating</option>
              <option value="1">1 - Poor</option>
              <option value="2">2 - Fair</option>
              <option value="3">3 - Good</option>
              <option value="4">4 - Very Good</option>
              <option value="5">5 - Excellent</option>
            </select>

            <label>Comment (What did you like/dislike?)</label>
            <input
              type="text"
              placeholder="Leave a comment"
              value={dishFeedback.comment}
              onChange={(e) =>
                setDishFeedback({ ...dishFeedback, comment: e.target.value })
              }
              required
              className="feedback-input"
            />
            <button type="submit">Submit Dish Feedback</button>
          </form>
        </div>
      </div>

      {message && <p className="message">{message}</p>}
    </div>
  );
}

function AnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('http://localhost:5000/api/feedback/analytics');
        const data = await response.json();
        setAnalyticsData(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const generalStats = { Good: 0, Average: 0, Bad: 0 };
  const specificDishStats = {};

  analyticsData.forEach((feedback) => {
    if (feedback.type === 'General') {
      generalStats[feedback.rating] = (generalStats[feedback.rating] || 0) + 1;
    } else if (feedback.type === 'Specific') {
      const ratingNum = parseInt(feedback.rating);
      if (!specificDishStats[feedback.dishName]) {
        specificDishStats[feedback.dishName] = { totalRating: 0, count: 0 };
      }
      specificDishStats[feedback.dishName].totalRating += ratingNum;
      specificDishStats[feedback.dishName].count += 1;
    }
  });

  const generalChartData = Object.entries(generalStats).map(([name, value]) => ({
    name,
    value,
  }));

  const dishChartData = Object.entries(specificDishStats).map(([dishName, stats]) => ({
    dishName,
    averageRating: (stats.totalRating / stats.count).toFixed(2),
  }));

  if (loading) return <div>Loading Analytics...</div>;

  return (
    <div className="analytics-dashboard analytics-large">
      <h1>Food Feedback Dashboard</h1>
      <div className="analytics-grid">
        <div className="chart-card">
          <h2>Overall Feedback (Bar)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={generalChartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h2>Overall Feedback (Pie)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={generalChartData}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {generalChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card dish-feedback">
          <h2>Dish Average Ratings</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dishChartData}>
              <XAxis dataKey="dishName" />
              <YAxis domain={[0, 5]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="averageRating" fill="#00C49F" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function MenuPage({ selectedDay }) {
  // Menu page shows images as before
  return (
    <div className="page-container menu-page">
      <MenuOfDay selectedDay={selectedDay} showImages={true} />
    </div>
  );
}

function App() {
  const today = new Date();
  const dayName = today.toLocaleString('en-US', { weekday: 'long' });
  const [selectedDay, setSelectedDay] = useState(dayName);

  return (
    <Router>
      <NavigationBar currentDay={dayName} setSelectedDay={setSelectedDay} />
      <Routes>
        <Route path="/" element={<FeedbackPage selectedDay={selectedDay} />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/menu" element={<MenuPage selectedDay={selectedDay} />} />
      </Routes>
    </Router>
  );
}

export default App;
