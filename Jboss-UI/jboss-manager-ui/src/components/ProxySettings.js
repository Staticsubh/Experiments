// src/components/ProxySettings.js
import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Paper } from '@mui/material';
import { apiService } from '../services/api';

const ProxySettings = () => {
    const [host, setHost] = useState('');
    const [port, setPort] = useState('');
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(false);

    const handleApplyProxy = async () => {
        setLoading(true);
        try {
            await apiService.setProxy({ host, port });
            setStatus('Proxy settings updated successfully');
        } catch (error) {
            setStatus(`Error: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Paper sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Proxy Settings</Typography>
            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                <TextField
                    label="Proxy Host"
                    value={host}
                    onChange={(e) => setHost(e.target.value)}
                />
                <TextField
                    label="Proxy Port"
                    value={port}
                    onChange={(e) => setPort(e.target.value)}
                />
                <Button
                    variant="contained"
                    onClick={handleApplyProxy}
                    disabled={loading}
                >
                    Apply Proxy
                </Button>
            </Box>
            {status && (
                <Typography 
                    color={status.includes('Error') ? 'error' : 'success'}
                    sx={{ mt: 1 }}
                >
                    {status}
                </Typography>
            )}
        </Paper>
    );
};

export default ProxySettings;