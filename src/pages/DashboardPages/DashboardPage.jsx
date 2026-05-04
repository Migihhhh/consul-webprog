import React from 'react';
import { 
  Typography, 
  Box,
} from '@mui/material';
import { BarChart } from '@mui/x-charts/BarChart';
import { PieChart } from '@mui/x-charts/PieChart';
import { Gauge } from '@mui/x-charts/Gauge';
import { DataGrid } from '@mui/x-data-grid';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'First Name', width: 150, editable: true },
  { field: 'lastName', headerName: 'Last Name', width: 150, editable: true },
  { field: 'age', headerName: 'Age', type: 'number', width: 110, editable: true },
  {
    field: 'fullName',
    headerName: 'Full Name',
    description: 'This column has a value getter and is not sortable.',
    sortable: false,
    width: 160,
    valueGetter: (value, row) => `${row.firstName || ''} ${row.lastName || ''}`,
  },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 14 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 31 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 31 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 11 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
  { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
  { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
  { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
  { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
];

const DashboardPage = () => {
  return (
    <Box sx={{ animateIn: 'fade-in', animationDuration: '1s' }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 900, mb: 4 }}>
        Overview
      </Typography>

      {/* Summary Section - full width stacked, same as charts */}
      <Box sx={{ width: '100%', mb: 3, bgcolor: 'background.paper', borderRadius: 4, border: '1px solid', borderColor: 'divider', p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 'bold', letterSpacing: '0.15em' }}>
            Total Users
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 900 }}>
            {rows.length}
          </Typography>
        </Box>
        <Box sx={{ width: 56, height: 56, borderRadius: '50%', bgcolor: 'divider', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Typography sx={{ fontWeight: 900, fontSize: '1.25rem' }}>👥</Typography>
        </Box>
      </Box>

      <Box sx={{ width: '100%', mb: 3, bgcolor: 'background.paper', borderRadius: 4, border: '1px solid', borderColor: 'divider', p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 'bold', letterSpacing: '0.15em' }}>
            Average Age
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 900 }}>
            {(rows.reduce((sum, row) => sum + (row.age || 0), 0) / rows.filter(r => r.age !== null).length).toFixed(1)}
          </Typography>
        </Box>
        <Box sx={{ width: 56, height: 56, borderRadius: '50%', bgcolor: 'divider', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Typography sx={{ fontWeight: 900, fontSize: '1.25rem' }}>📊</Typography>
        </Box>
      </Box>

      <Box sx={{ width: '100%', mb: 6, bgcolor: 'background.paper', borderRadius: 4, border: '1px solid', borderColor: 'divider', p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 'bold', letterSpacing: '0.15em' }}>
            Storage Used
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 900 }}>
            75%
          </Typography>
        </Box>
        <Gauge width={80} height={80} value={75} sx={{ '& .MuiGauge-valueArc': { fill: '#f4f4f5' } }} />
      </Box>


      {/* Charts - full width stacked, same as Recent Users */}
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 800, mb: 2 }}>
        Quarterly Sales
      </Typography>
      <Box sx={{ width: '100%', mb: 4, bgcolor: 'background.paper', borderRadius: 4, border: '1px solid', borderColor: 'divider', p: 2 }}>
        <BarChart
          series={[
            { data: [35, 44, 24, 34], label: 'Shorts', color: '#a1a1aa' },
            { data: [51, 6, 49, 30], label: 'Long Form', color: '#f4f4f5' },
          ]}
          height={350}
          xAxis={[{ data: ['Q1', 'Q2', 'Q3', 'Q4'], scaleType: 'band' }]}
          margin={{ top: 20, bottom: 30, left: 50, right: 20 }}
          autoWidth
        />
      </Box>

      <Typography variant="h5" gutterBottom sx={{ fontWeight: 800, mb: 2 }}>
        Platform Distribution
      </Typography>
      <Box sx={{ width: '100%', mb: 6, bgcolor: 'background.paper', borderRadius: 4, border: '1px solid', borderColor: 'divider', p: 2 }}>
        <PieChart
          series={[
            {
              data: [
                { id: 0, value: 10, label: 'YouTube', color: '#f4f4f5' },
                { id: 1, value: 15, label: 'Instagram', color: '#71717a' },
                { id: 2, value: 20, label: 'TikTok', color: '#3f3f46' },
              ],
              innerRadius: 60,
              outerRadius: 120,
              paddingAngle: 5,
              cornerRadius: 6,
            },
          ]}
          height={350}
          autoWidth
        />
      </Box>

      {/* DataGrid */}
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 800, mb: 2 }}>
        Recent Users
      </Typography>
      <Box sx={{ height: 400, width: '100%', mb: 6, bgcolor: 'background.paper', borderRadius: 4, overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
        <DataGrid
          rows={rows}
          columns={columns}
          initialState={{
            pagination: {
              paginationModel: { pageSize: 5 },
            },
          }}
          pageSizeOptions={[5]}
          checkboxSelection
          disableRowSelectionOnClick
          sx={{
            border: 'none',
            '& .MuiDataGrid-cell:focus': { outline: 'none' },
            '& .MuiDataGrid-columnHeaderTitle': { fontWeight: 'bold' },
          }}
        />
      </Box>

      {/* Map Section */}
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 800, mb: 2 }}>
        Studio Location
      </Typography>
      <Box sx={{ height: 500, width: '100%', borderRadius: 4, overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
        <MapContainer center={[14.604253, 120.994314]} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <Marker position={[14.604253, 120.994314]}>
            <Popup>
              National University-Manila <br /> 
              551 F Jhocson St, Sampaloc, Manila
            </Popup>
          </Marker>
        </MapContainer>
      </Box>
    </Box>
  );
};

export default DashboardPage;
