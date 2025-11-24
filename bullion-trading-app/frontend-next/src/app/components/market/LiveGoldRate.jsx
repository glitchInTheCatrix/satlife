import { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Skeleton, Box } from '@mui/material';
import { FaCoins } from 'react-icons/fa';

// This is a mock function - replace with your actual API call
const fetchGoldRate = async () => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      // Mock data - replace with real API call
      resolve({
        price: 5832.45,
        change: 24.50,
        changePercent: 0.42,
        lastUpdated: new Date().toISOString(),
        currency: 'INR',
        unit: '10g'
      });
    }, 500);
  });
};

const LiveGoldRate = () => {
  const [goldRate, setGoldRate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getGoldRate = async () => {
      try {
        setLoading(true);
        const data = await fetchGoldRate();
        setGoldRate(data);
      } catch (err) {
        console.error('Error fetching gold rate:', err);
        setError('Failed to fetch gold rate');
      } finally {
        setLoading(false);
      }
    };

    getGoldRate();
    // Refresh every 5 minutes
    const interval = setInterval(getGoldRate, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  if (error) {
    return (
      <Card sx={{ minWidth: 300, mb: 3 }}>
        <CardContent>
          <Typography color="error">{error}</Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card 
      sx={{ 
        background: 'linear-gradient(135deg, #1e1e1e 0%, #121212 100%)',
        color: 'white',
        borderRadius: 2,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.25)',
        minWidth: 300,
        mb: 3
      }}
    >
      <CardContent>
        <Box display="flex" alignItems="center" mb={2}>
          <FaCoins size={24} style={{ marginRight: 12, color: '#FFD700' }} />
          <Typography variant="h6" component="div">
            Live Gold Rate
          </Typography>
        </Box>
        
        {loading ? (
          <Box>
            <Skeleton variant="text" width={150} height={40} />
            <Skeleton variant="text" width={100} height={24} />
          </Box>
        ) : (
          <Box>
            <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', mb: 1 }}>
              ₹{goldRate.price?.toLocaleString('en-IN')}
              <Typography 
                component="span" 
                sx={{
                  ml: 1.5,
                  color: goldRate.change >= 0 ? '#4caf50' : '#f44336',
                  fontSize: '1rem',
                  fontWeight: '500'
                }}
              >
                {goldRate.change >= 0 ? '↑' : '↓'} {Math.abs(goldRate.change).toFixed(2)} ({goldRate.changePercent}%)
              </Typography>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {goldRate.currency} / {goldRate.unit}
            </Typography>
            <Typography variant="caption" color="text.secondary" display="block" mt={1}>
              Updated: {new Date(goldRate.lastUpdated).toLocaleTimeString()}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default LiveGoldRate;
