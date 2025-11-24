import { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Box, ToggleButtonGroup, ToggleButton, Skeleton } from '@mui/material';
import { FaCoins, FaGem, FaArrowUp, FaArrowDown, FaSync } from 'react-icons/fa';
import { useMetalRateStore } from '../../store/useMetalRateStore';

const LiveRates = () => {
  const [metalType, setMetalType] = useState('gold');
  const { rates, loading, error, fetchMetalRate, fetchAllRates } = useMetalRateStore();
  const rate = rates[metalType];
  
  // Format currency based on the rate's currency
  const formatCurrency = (value) => {
    if (!value) return 'Loading...';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: rate?.currency || 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  };

  // Format time
  const formatTime = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  // Handle metal type change
  const handleMetalChange = (event, newMetalType) => {
    if (newMetalType !== null) {
      setMetalType(newMetalType);
      fetchMetalRate(newMetalType, 'INR');
    }
  };

  // Handle manual refresh
  const handleRefresh = () => {
    if (metalType === 'all') {
      fetchAllRates('INR');
    } else {
      fetchMetalRate(metalType, 'INR');
    }
  };

  // Initial fetch and set up auto-refresh
  useEffect(() => {
    fetchAllRates('INR');
    const interval = setInterval(() => fetchAllRates('INR'), 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // Error state
  if (error) {
    return (
      <Card sx={{ minWidth: 300, mb: 3 }}>
        <CardContent>
          <Typography color="error">{error}</Typography>
          <button onClick={handleRefresh} style={{ marginTop: '10px' }}>Retry</button>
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
        mb: 3,
        overflow: 'visible'
      }}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Box display="flex" alignItems="center">
            {metalType === 'gold' ? (
              <FaCoins size={24} style={{ marginRight: 12, color: '#FFD700' }} />
            ) : (
              <FaGem size={24} style={{ marginRight: 12, color: '#C0C0C0' }} />
            )}
            <Typography variant="h6" component="div">
              {metalType === 'gold' ? 'Gold' : 'Silver'} Rates
            </Typography>
          </Box>
          <Box display="flex" alignItems="center">
            <ToggleButtonGroup
              value={metalType}
              exclusive
              onChange={handleMetalChange}
              aria-label="metal type"
              size="small"
              sx={{
                '& .MuiToggleButton-root': {
                  color: 'rgba(255, 255, 255, 0.7)',
                  borderColor: 'rgba(255, 255, 255, 0.12)',
                  '&.Mui-selected': {
                    color: '#fff',
                    backgroundColor: 'rgba(255, 255, 255, 0.16)'
                  },
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.08)'
                  }
                }
              }}
            >
              <ToggleButton value="gold" aria-label="gold">
                Gold
              </ToggleButton>
              <ToggleButton value="silver" aria-label="silver">
                Silver
              </ToggleButton>
            </ToggleButtonGroup>
            <Box 
              onClick={handleRefresh} 
              sx={{ 
                ml: 1, 
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                padding: '8px',
                borderRadius: '50%',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.08)'
                }
              }}
            >
              <FaSync className={loading ? 'spin' : ''} />
            </Box>
          </Box>
        </Box>

        {loading ? (
          <Box>
            <Skeleton variant="text" width="60%" height={40} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
            <Skeleton variant="text" width="40%" height={24} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
          </Box>
        ) : rate ? (
          <>
            <Box display="flex" alignItems="flex-end" mb={1}>
              <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                {formatCurrency(rate.price)}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ ml: 1, mb: 0.5 }}>
                / {rate.unit}
              </Typography>
            </Box>
            
            <Box display="flex" alignItems="center" mb={2}>
              <Box 
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  color: rate.change24h >= 0 ? '#4caf50' : '#f44336',
                  bgcolor: rate.change24h >= 0 ? 'rgba(76, 175, 80, 0.1)' : 'rgba(244, 67, 54, 0.1)',
                  px: 1.5,
                  py: 0.5,
                  borderRadius: 4,
                  fontSize: '0.875rem',
                  fontWeight: 500
                }}
              >
                {rate.change24h >= 0 ? (
                  <FaArrowUp size={12} style={{ marginRight: 4 }} />
                ) : (
                  <FaArrowDown size={12} style={{ marginRight: 4 }} />
                )}
                {Math.abs(rate.change24h).toFixed(2)}%
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
                Updated: {formatTime(rate.lastUpdated)}
              </Typography>
            </Box>
          </>
        ) : null}
      </CardContent>
      <style jsx global>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </Card>
  );
};

export default LiveRates;