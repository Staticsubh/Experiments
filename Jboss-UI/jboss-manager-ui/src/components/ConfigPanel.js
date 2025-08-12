// src/components/ConfigPanel.js
import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Paper, CircularProgress } from '@mui/material';
import { apiService } from '../services/api';

const ConfigPanel = () => {
    const [config, setConfig] = useState('');
    const [packageName, setPackageName] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [configLoading, setConfigLoading] = useState(false);
    const [showConfig, setShowConfig] = useState(false);

    const handleViewConfig = async () => {
        if (showConfig) {
            // If config is already shown, just hide it
            setShowConfig(false);
            return;
        }

        setConfigLoading(true);
        try {
            const result = await apiService.fetchConfig();
            setConfig(result);
            setError('');
            setShowConfig(true);
        } catch (err) {
            setError(err.message);
        } finally {
            setConfigLoading(false);
        }
    };

    const handleToggleDebug = async () => {
        if (!packageName.trim()) return;
        
        setLoading(true);
        try {
            await apiService.toggleDebug(packageName);
            setConfig(`Debug enabled for package: ${packageName}`);
            setError('');
            setShowConfig(true);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Paper sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>JBoss Configuration</Typography>
            
            <Button 
                variant="contained" 
                onClick={handleViewConfig}
                disabled={configLoading}
                sx={{ mb: 2, mr: 2 }}
            >
                {showConfig ? "Hide Configuration" : "View Configuration"}
            </Button>
            
            {configLoading && <CircularProgress size={24} sx={{ ml: 2 }} />}
            
            {error && (
                <Typography color="error" sx={{ mt: 2 }}>
                    {error}
                </Typography>
            )}
            
            {showConfig && config && (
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
                        {config}
                    </pre>
                </Paper>
            )}
            
            <Box sx={{ mt: 2 }}>
                <TextField
                    fullWidth
                    label="Package Name"
                    value={packageName}
                    onChange={(e) => setPackageName(e.target.value)}
                    sx={{ mb: 2 }}
                />
                <Button
                    variant="contained"
                    onClick={handleToggleDebug}
                    disabled={loading}
                >
                    Toggle Debug
                </Button>
            </Box>
        </Paper>
    );
};

export default ConfigPanel;