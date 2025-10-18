
import React, { useState, useCallback, useMemo } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { JobListings } from './pages/JobListings';
import { StudentDashboard } from './pages/StudentDashboard';
import { RecruiterDashboard } from './pages/RecruiterDashboard';
import { ResumeAnalyzer } from './pages/ResumeAnalyzer'; // Import the new page
import { AppContext } from './contexts/AppContext';
import { UserType } from './types';
import type { Job, Application } from './types';
import { MOCK_JOBS, MOCK_APPLICATIONS } from './constants';


function App() {
  const [userType, setUserType] = useState<UserType>(UserType.Student);
  const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS);
  const [applications, setApplications] = useState<Application[]>(MOCK_APPLICATIONS);

  const switchUserType = useCallback(() => {
    setUserType(prev => prev === UserType.Student ? UserType.Recruiter : UserType.Student);
  }, []);
  
  const addApplication = useCallback((newApplication: Application) => {
    setApplications(prev => [...prev, newApplication]);
  }, []);

  const appContextValue = useMemo(() => ({
    userType,
    switchUserType,
    jobs,
    applications,
    addApplication
  }), [userType, switchUserType, jobs, applications, addApplication]);

  return (
    <AppContext.Provider value={appContextValue}>
      <HashRouter>
        <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
          <Header />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<JobListings />} />
              <Route path="/student-dashboard" element={<StudentDashboard />} />
              <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} />
              <Route path="/resume-analyzer" element={<ResumeAnalyzer />} /> {/* Add the new route */}
            </Routes>
          </main>
        </div>
      </HashRouter>
    </AppContext.Provider>
  );
}

export default App;