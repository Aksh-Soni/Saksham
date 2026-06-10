import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Login from './components/Login';
import Upload from './components/Upload';
import ViewDocumentsPage from './components/View';
import SignUp from './components/Sign';
import { Home } from './pages/Home';
import About from './pages/About';
import SupportPage from './pages/Support';
import SchemePage from './pages/Scheme';
import ProfilePage from './pages/Profile';
import UserRoute from './components/UserRoute';
import YourScholarships from './pages/YourScholarships';
import ApplyNow from './pages/Apply';


const getTokenUserId = () => {
  const token = localStorage.getItem('token');
  if (!token) return null;
  try {
    const decoded = jwtDecode(token);
    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      localStorage.removeItem('token');
      return null;
    }
    return decoded?.userId ? decoded.userId : null;
  } catch {
    return null;
  }
};

const App = () => {
  const [user, setUser] = useState(null);
  const userId = getTokenUserId();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    // fetch fresh user data from backend
    axios.get('http://localhost:8000/api/user/profile', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      if (res.data.success) {
        setUser({ ...res.data.user, userId: res.data.user._id });
      }
    }).catch(() => {
      // fallback to JWT payload if request fails
      try {
        const decoded = jwtDecode(token);
        setUser(decoded);
      } catch {}
    });
  }, []);

  return (
    <div className="App">
      <Navbar />
      <main>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />

          <Route element={<UserRoute />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/schemes" element={<SchemePage />} />
            <Route path="/upload" element={userId ? <Upload userId={userId} /> : <Navigate to="/login" />} />
            <Route path="/view/:userId" element={userId ? <ViewDocumentsPage userId={userId} /> : <Navigate to="/login" />} />
            <Route path="/apply/:scholarshipId" element={userId ? <ApplyNow userId={userId} /> : <Navigate to="/login" />} />
            <Route path="/profile" element={user ? <ProfilePage user={user} /> : <Navigate to="/login" />} />
            <Route path="/your-scholarships" element={userId ? <YourScholarships userId={userId} /> : <Navigate to="/login" />} />
          </Route>
        </Routes>
      </main>
      <Footer />
      <ToastContainer />
    </div>
  );
};

export default App;
