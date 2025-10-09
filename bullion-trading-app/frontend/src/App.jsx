import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import Login from './components/Login';
import Signup from './components/Signup';
import Navbar from './components/Navbar';
import { Box, Container, Typography, Button } from '@mui/material';
import theme from './theme';

// A wrapper for protected routes
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = !!localStorage.getItem('token');
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

// Dashboard component with logout button
const Dashboard = () => {
  const navigate = useNavigate();
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <Container>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          minHeight: '70vh',
          justifyContent: 'center',
          textAlign: 'center',
          p: 3,
        }}
      >
        <Typography variant="h3" component="h1" gutterBottom>
          Welcome to SatLife
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph sx={{ maxWidth: '800px', mb: 4 }}>
          Manage your bullion investments with our comprehensive trading platform.
          Track prices, execute trades, and monitor your portfolio all in one place.
        </Typography>
        <Button 
          variant="contained" 
          size="large"
          onClick={handleLogout}
          sx={{ mt: 2, px: 4, py: 1.5 }}
        >
          Logout
        </Button>
      </Box>
    </Container>
  );
};

// Main App component
function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            backgroundColor: 'background.default',
          }}
        >
          <Navbar />
          <Box
            component="main"
            sx={{
              flexGrow: 1,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
