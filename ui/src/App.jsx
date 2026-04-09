import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TwinProvider } from './context/TwinContext';
import Login from './pages/Login';
import ManagerDashboard from './pages/ManagerDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import TaskDetails from './pages/TaskDetails';
import TwinFAB from './components/TwinFAB';

function App() {
  return (
    <TwinProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/manager" element={<ManagerDashboard />} />
          <Route path="/employee" element={<EmployeeDashboard />} />
          <Route path="/task/:taskId" element={<TaskDetails />} />
        </Routes>
        <TwinFAB />
      </BrowserRouter>
    </TwinProvider>
  );
}

export default App;
