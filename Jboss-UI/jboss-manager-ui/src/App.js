// src/App.js
import React from 'react';
import { Container, Box, Paper, Grid, Typography } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import QueryPanel from './components/QueryPanel';
import ConfigPanel from './components/ConfigPanel';
import LogPanel from './components/LogPanel';
import ProxySettings from './components/ProxySettings';

const theme = createTheme({
    palette: {
        primary: {
            main: '#1976d2',
        },
        background: {
            default: '#f5f5f5',
        },
    },
    components: {
        MuiPaper: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                        boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
                    },
                },
            },
        },
    },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="lg">
        <Box sx={{ 
            mt: 4,
            backgroundColor: '#f5f5f5',
            borderRadius: 12,
            p: 2,
            minHeight: '100vh'
          }}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Paper sx={{ 
                p: 2,
                bgcolor: 'background.paper',
                borderRadius: 12,
                border: '1px solid #e0e0e0'
              }}>
                <QueryPanel />
              </Paper>
            </Grid>
            <Grid item xs={6}>
              <Paper sx={{ 
                p: 2,
                bgcolor: 'background.paper',
                borderRadius: 12,
                border: '1px solid #e0e0e0'
              }}>
                <ConfigPanel />
              </Paper>
            </Grid>
            <Grid item xs={6}>
              <Paper sx={{ 
                p: 2,
                bgcolor: 'background.paper',
                borderRadius: 12,
                border: '1px solid #e0e0e0'
              }}>
                <LogPanel />
              </Paper>
            </Grid>
            <Grid item xs={12}>
              <Paper sx={{ 
                p: 2,
                bgcolor: 'background.paper',
                borderRadius: 12,
                border: '1px solid #e0e0e0'
              }}>
                <ProxySettings />
              </Paper>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </ThemeProvider>
  );
}

export default App;