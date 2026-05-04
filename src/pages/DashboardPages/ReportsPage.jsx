import React, { useRef } from 'react';
import { Typography, Box, Button, Stack, Card, CardContent } from '@mui/material';
import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts/LineChart';
import { PieChart } from '@mui/x-charts/PieChart';
import { Gauge } from '@mui/x-charts/Gauge';
import { DataGrid } from '@mui/x-data-grid';

const ReportsPage = () => {
  const printRef = useRef(null);

  const handlePrint = () => {
    const printContent = printRef.current;
    if (!printContent) return;

    const printWindow = window.open('', '_blank', 'width=1200,height=900');
    if (!printWindow) return;

    const headMarkup = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'))
      .map((node) => node.outerHTML)
      .join('');

    const exportedAt = new Intl.DateTimeFormat('en-US', {
      dateStyle: 'long',
      timeStyle: 'short',
    }).format(new Date());

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Print Report</title>
        ${headMarkup}
        <style>
          @page { size: A4; margin: 16mm; }
          * { box-sizing: border-box; }
          body {
            margin: 0;
            font-family: Arial, Helvetica, sans-serif;
            background: #fff;
            color: #1f2937;
          }
          .report-shell { padding: 20px; }
          .report-header {
            margin-bottom: 24px;
            padding-bottom: 14px;
            border-bottom: 1px solid #d1d5db;
          }
          .report-header h1 { margin: 0 0 6px; font-size: 28px; font-weight: 700; }
          .report-header p { margin: 0; font-size: 14px; color: #6b7280; line-height: 1.5; }
          .report-content .MuiCard-root {
            box-shadow: none !important;
            border: 1px solid #e5e7eb;
            break-inside: avoid;
            page-break-inside: avoid;
            margin-bottom: 20px;
          }
          .report-content .MuiCardContent-root { padding: 20px; }
          .report-content svg { max-width: 100%; }
        </style>
      </head>
      <body>
        <div class="report-shell">
          <header class="report-header">
            <h1>Reports Summary</h1>
            <p>Analytics overview for generated reports, category breakdown, and completion performance.</p>
            <p>Prepared on ${exportedAt}</p>
          </header>
          <section class="report-content">
            ${printContent.outerHTML}
          </section>
        </div>
      </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 500);
  };

  return (
    <Box>
      <Stack
        direction={{ xs: "column", md: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", md: "center" }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900 }}>Reports</Typography>
          <Typography variant="body2" color="text.secondary">
            Report analytics overview showing generated reports, category breakdown, and current completion performance.
          </Typography>
        </Box>
        <Stack direction="row" spacing={1.5} flexWrap="wrap">
          <Button 
            variant="contained" 
            onClick={handlePrint} 
            sx={{ 
              bgcolor: 'white', 
              color: 'black', 
              borderRadius: 3,
              textTransform: 'none',
              fontWeight: 700,
              px: 3,
              '&:hover': { bgcolor: '#e4e4e7' } 
            }}
          >
            Generate Report
          </Button>
          <Button 
            variant="outlined" 
            sx={{ 
              borderRadius: 3,
              textTransform: 'none',
              fontWeight: 700,
              px: 3,
              borderColor: 'zinc.700',
              color: 'white',
              '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.05)' }
            }}
          >
            Export
          </Button>
          <Button 
            variant="outlined" 
            sx={{ 
              borderRadius: 3,
              textTransform: 'none',
              fontWeight: 700,
              px: 3,
              borderColor: 'zinc.700',
              color: 'white',
              '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.05)' }
            }}
          >
            Filter
          </Button>
        </Stack>
      </Stack>

      <Stack ref={printRef} spacing={3}>
        <Card sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>Monthly Report Output</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              This chart compares how many reports were generated and how many were completed across the last four months.
            </Typography>
            <BarChart
              xAxis={[{ scaleType: 'band', data: ['January', 'February', 'March', 'April'], label: 'Months' }]}
              series={[
                { data: [18, 24, 20, 27], label: 'Generated', color: '#f4f4f5' },
                { data: [12, 19, 17, 23], label: 'Completed', color: '#71717a' },
              ]}
              height={350}
              autoWidth
            />
          </CardContent>
        </Card>

        <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
          <Card sx={{ flex: 1, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Report Category Share</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                This chart shows the distribution of report requests by category for the current reporting period.
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <PieChart
                  series={[{
                    data: [
                      { id: 0, value: 14, label: 'Sales', color: '#f4f4f5' },
                      { id: 1, value: 10, label: 'Users', color: '#a1a1aa' },
                      { id: 2, value: 8, label: 'Inventory', color: '#71717a' },
                      { id: 3, value: 6, label: 'Finance', color: '#3f3f46' },
                    ]
                  }]}
                  width={280}
                  height={220}
                />
              </Box>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Completion Rate</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                The gauge highlights the current percentage of reports completed on time based on the latest reporting cycle.
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 220 }}>
                <Gauge width={180} height={180} value={78} sx={{ '& .MuiGauge-valueArc': { fill: '#f4f4f5' } }} />
              </Box>
            </CardContent>
          </Card>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ReportsPage;
