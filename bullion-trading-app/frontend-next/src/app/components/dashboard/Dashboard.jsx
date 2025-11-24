import { useNavigate } from 'react-router-dom';
import { Box, Container, Typography, Button } from '@mui/material';
import { LiveRates } from '../market';

const Dashboard = () => {
  const navigate = useNavigate();
  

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
        
        {/* Live Rates Card */}
        <Box sx={{ width: '100%', maxWidth: 500, mb: 4 }}>
          <LiveRates />
        </Box>
    
      </Box>
    </Container>
  );
};

export default Dashboard;
