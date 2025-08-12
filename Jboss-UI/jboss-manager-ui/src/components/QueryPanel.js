// src/components/QueryPanel.js
import React, { useState } from 'react';
import { TextField, Button, Box, Paper, Typography, CircularProgress } from '@mui/material';
import { apiService } from '../services/api';

const QueryPanel = () => {
    const [query, setQuery] = useState('');
    const [response, setResponse] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleQuery = async () => {
        if (!query.trim()) return;
        
        setLoading(true);
        try {
            const result = await apiService.fetchQuery(query);
            setResponse(result);
            setError('');
        } catch (err) {
            setError(err.message);
            setResponse('');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Paper sx={{ p: 2 }}>
            <Typography variant="h6">AthenaGPT Query</Typography>
            <TextField
                fullWidth
                label="Enter your query"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                sx={{ mb: 2 }}
            />
            <Button
                variant="contained"
                onClick={handleQuery}
                disabled={loading}
                sx={{ mb: 2 }}
            >
                Ask AthenaGPT
            </Button>
            {loading && <CircularProgress size={24} sx={{ ml: 2 }} />}
            {error ? (
                <Typography color="error" sx={{ mt: 2 }}>
                    {error}
                </Typography>
            ) : response && (
                <pre style={{ whiteSpace: 'pre-wrap' }}>{response}</pre>
            )}
        </Paper>
    );
};

export default QueryPanel;