import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import { Login, Register } from './pages/Auth';
import Careers from './pages/Careers';
import CareerDetail from './pages/CareerDetail';
import Assessment from './pages/Assessment';
import Results from './pages/Results';
import Roadmap from './pages/Roadmap';
import Resources from './pages/Resources';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import CareerMatch from './pages/CareerMatch';
import Progress from './pages/Progress';
import './styles.css';

function Private({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/:slug" element={<CareerDetail />} />
        <Route
          path="/career-match"
          element={
            <Private>
              <CareerMatch />
            </Private>
          }
        />
        <Route
          path="/dashboard"
          element={
            <Private>
              <Dashboard />
            </Private>
          }
        />
        <Route
          path="/assessment"
          element={
            <Private>
              <Assessment />
            </Private>
          }
        />
        <Route
          path="/results"
          element={
            <Private>
              <Results />
            </Private>
          }
        />
        <Route
          path="/roadmap"
          element={
            <Private>
              <Roadmap />
            </Private>
          }
        />
        <Route
          path="/resources"
          element={
            <Private>
              <Resources />
            </Private>
          }
        />
        <Route
          path="/progress"
          element={
            <Private>
              <Progress />
            </Private>
          }
        />
        <Route
          path="/profile"
          element={
            <Private>
              <Profile />
            </Private>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
