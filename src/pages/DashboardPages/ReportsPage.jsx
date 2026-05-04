import React from 'react';
import { Typography, Box } from '@mui/material';
import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts/LineChart';

const ReportsPage = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 900, mb: 4 }}>
        Performance Reports
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ fontWeight: 800, mb: 2 }}>
        Engagement Over Time
      </Typography>
      <Box sx={{ width: '100%', mb: 4, bgcolor: 'background.paper', borderRadius: 4, border: '1px solid', borderColor: 'divider', p: 2 }}>
        <BarChart
          xAxis={[{ scaleType: 'band', data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'] }]}
          series={[{ data: [4000, 3000, 2000, 2780, 1890, 2390], label: 'Views', color: '#f4f4f5' }]}
          height={380}
          margin={{ top: 20, bottom: 40, left: 60, right: 20 }}
          autoWidth
        />
      </Box>

      <Typography variant="h5" gutterBottom sx={{ fontWeight: 800, mb: 2 }}>
        Watch Time (hours)
      </Typography>
      <Box sx={{ width: '100%', mb: 4, bgcolor: 'background.paper', borderRadius: 4, border: '1px solid', borderColor: 'divider', p: 2 }}>
        <LineChart
          xAxis={[{ data: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], label: 'Day' }]}
          series={[
            { data: [2, 5.5, 2, 8.5, 1.5, 5, 3, 6, 4, 7], label: 'Shorts', color: '#a1a1aa' },
            { data: [8, 4, 6, 2.5, 7, 3, 8, 5, 9, 6], label: 'Long Form', color: '#f4f4f5' },
          ]}
          height={380}
          margin={{ top: 20, bottom: 40, left: 60, right: 20 }}
          autoWidth
        />
      </Box>
    </Box>
  );
};

export default ReportsPage;
