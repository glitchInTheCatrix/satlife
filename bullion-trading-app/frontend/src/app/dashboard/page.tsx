'use client';

import React from 'react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Box, Container, Typography, Paper, Grid } from '@mui/material';
import { useAuthStore } from '@/store/useAuthStore';

const DashboardPage = () => {
  const user = useAuthStore((state) => state.user);

  return (
    <ProtectedRoute>
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            Welcome back, {user?.name || 'User'}!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your bullion investments and track live market rates.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Summary Card */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, display: 'flex', flexDirection: 'column', height: 200, borderRadius: 2 }}>
              <Typography variant="h6" color="primary" gutterBottom>
                Account Balance
              </Typography>
              <Typography variant="h3" sx={{ mt: 2 }}>
                ${user?.balance?.toLocaleString() || '0.00'}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 'auto' }}>
                Available for trading
              </Typography>
            </Paper>
          </Grid>

          {/* Placeholder for Live Rates */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3, display: 'flex', flexDirection: 'column', minHeight: 200, borderRadius: 2 }}>
              <Typography variant="h6" color="primary" gutterBottom>
                Market Overview
              </Typography>
              <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Typography color="text.secondary">
                  Live market rates module will be implemented here.
                </Typography>
              </Box>
            </Paper>
          </Grid>

          {/* Recent Activity Placeholder */}
          <Grid item xs={12}>
            <Paper sx={{ p: 3, display: 'flex', flexDirection: 'column', minHeight: 300, borderRadius: 2 }}>
              <Typography variant="h6" color="primary" gutterBottom>
                Recent Transactions
              </Typography>
              <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Typography color="text.secondary">
                  No recent transactions to display.
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </ProtectedRoute>
  );
};

export default DashboardPage;
