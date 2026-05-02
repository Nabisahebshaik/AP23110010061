import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container, Box, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AllNotifications from './pages/AllNotifications';
import PriorityInbox from './pages/PriorityInbox';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    background: {
      default: '#f5f7fa',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    button: {
      textTransform: 'none',
      fontWeight: 500,
    }
  },
  shape: {
    borderRadius: 8,
  },
});

function NavButtons() {
  const location = useLocation();
  const isPriority = location.pathname === '/priority';

  return (
    <Box display="flex" gap={2}>
      <Button 
        component={Link} 
        to="/" 
        variant={!isPriority ? 'contained' : 'text'}
        color="primary"
        disableElevation
      >
        All Notifications
      </Button>
      <Button 
        component={Link} 
        to="/priority" 
        variant={isPriority ? 'contained' : 'text'}
        color="primary"
        disableElevation
      >
        Priority Inbox
      </Button>
    </Box>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppBar position="static" color="inherit" elevation={1} sx={{ borderBottom: '1px solid #e0e0e0' }}>
          <Container maxWidth="lg">
            <Toolbar disableGutters>
              <NotificationsIcon color="primary" sx={{ mr: 1.5 }} />
              <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600, color: '#333' }}>
                Campus Hub
              </Typography>
              <NavButtons />
            </Toolbar>
          </Container>
        </AppBar>
        
        <Container maxWidth="md" sx={{ mt: 4, mb: 8 }}>
          <Routes>
            <Route path="/" element={<AllNotifications />} />
            <Route path="/priority" element={<PriorityInbox />} />
          </Routes>
        </Container>
      </Router>
    </ThemeProvider>
  );
}

export default App;
