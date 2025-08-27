import React from 'react';
import { Box, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import Navbar from '~/user/components/Layout/Navbar';
import Footer from '~/user/components/Layout/Footer';

const theme = createTheme({
    palette: {
        background: {
            default: '#f4f4f4',
        },
        primary: {
            main: '#1976d2',
        },
        secondary: {
            main: '#dc004e',
        },
        error: {
            main: '#f44336',
        },
    },
});

const DefaultLayout = ({ children }) => {
    return (
        <ThemeProvider theme={theme}>
            <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
                <CssBaseline />
                <Navbar />
                <Box
                    component="main"
                    sx={{
                        flexGrow: 1,
                        bgcolor: 'background.default',
                        p: 3,
                        overflow: 'auto',
                    }}
                >
                    {children}
                </Box>
              
            </Box>
            <Footer/>
        </ThemeProvider>
    );
};

export default DefaultLayout;
