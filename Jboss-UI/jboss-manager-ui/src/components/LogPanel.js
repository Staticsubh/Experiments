// src/components/LogPanel.js
import React, { useState } from 'react';
import { Typography, Paper, Button, CircularProgress } from '@mui/material';
import { apiService } from '../services/api';

const LogPanel = () => {
    const [logs, setLogs] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showLogs, setShowLogs] = useState(false);

    const handleViewLogs = async () => {
        if (showLogs) {
            // If logs are already shown, just hide them
            setShowLogs(false);
            return;
        }

        setLoading(true);
        try {
            const result = await apiService.fetchLogs();
            setLogs(result);
            setError('');
            setShowLogs(true);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Paper sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Log Viewer</Typography>
            <Button 
                variant="contained" 
                onClick={handleViewLogs}
                disabled={loading}
                sx={{ mb: 2 }}
            >
                {showLogs ? "Hide Logs" : "View Logs"}
            </Button>
            
            {loading && <CircularProgress size={24} sx={{ ml: 2 }} />}
            
            {error && (
                <Typography color="error" sx={{ mt: 2 }}>
                    {error}
                </Typography>
            )}
            
            {showLogs && logs && (
                <Paper 
                    elevation={2} 
                    sx={{ 
                        mt: 2, 
                        p: 2, 
                        maxHeight: '400px', 
                        overflow: 'auto',
                        backgroundColor: '#f5f5f5'
                    }}
                >
                    <pre style={{ whiteSpace: 'pre-wrap', margin: 0 }}>
                        {logs}
                    </pre>
                </Paper>
            )}
        </Paper>
    );
};

export default LogPanel;