import React from 'react';
import { Typography, Box, Card } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'firstName', headerName: 'First name', width: 130 },
  { field: 'lastName', headerName: 'Last name', width: 130 },
  { field: 'role', headerName: 'Role', width: 130 },
  { field: 'status', headerName: 'Status', width: 130 },
];

const rows = [
  { id: 1, lastName: 'Consul', firstName: 'Miggy', role: 'Admin', status: 'Active' },
  { id: 2, lastName: 'Doe', firstName: 'Jane', role: 'Editor', status: 'Pending' },
  { id: 3, lastName: 'Smith', firstName: 'John', role: 'Viewer', status: 'Inactive' },
];

const UsersPage = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 900, mb: 4 }}>
        User Management
      </Typography>
      
      <Card sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: 4, overflow: 'hidden' }}>
        <Box sx={{ height: 600, width: '100%' }}>
          <DataGrid
            rows={rows}
            columns={columns}
            initialState={{
              pagination: {
                paginationModel: { page: 0, pageSize: 10 },
              },
            }}
            pageSizeOptions={[5, 10]}
            checkboxSelection
            sx={{ border: 'none' }}
          />
        </Box>
      </Card>
    </Box>
  );
};

export default UsersPage;
