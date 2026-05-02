import React, { useEffect, useState } from 'react';
import { fetchNotifications } from '../api/api';
import NotificationCard from '../components/NotificationCard';
import { useReadStatus } from '../hooks/useReadStatus';
import { Typography, Box, CircularProgress, Select, MenuItem, FormControl, InputLabel, Button, Divider } from '@mui/material';

const AllNotifications = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const { readIds, markAsRead, markAllAsRead } = useReadStatus();
    const [filterType, setFilterType] = useState('');

    const loadNotifications = async () => {
        setLoading(true);
        const params = {};
        if (filterType) params.notification_type = filterType;
        
        const data = await fetchNotifications(params);
        const sorted = (data.notifications || []).sort((a, b) => new Date(b.Timestamp) - new Date(a.Timestamp));
        setNotifications(sorted);
        setLoading(false);
    };

    useEffect(() => {
        loadNotifications();
    }, [filterType]);

    const handleMarkAllRead = () => {
        markAllAsRead(notifications.map(n => n.ID));
    };

    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2} flexWrap="wrap" gap={2}>
                <Typography variant="h5" fontWeight="600">
                    All Notifications
                </Typography>
                
                <Box display="flex" gap={2} alignItems="center" flexWrap="wrap">
                    <FormControl size="small" sx={{ minWidth: 150, bgcolor: 'background.paper' }}>
                        <InputLabel>Filter Type</InputLabel>
                        <Select
                            value={filterType}
                            label="Filter Type"
                            onChange={(e) => setFilterType(e.target.value)}
                        >
                            <MenuItem value=""><em>All Types</em></MenuItem>
                            <MenuItem value="Event">Event</MenuItem>
                            <MenuItem value="Result">Result</MenuItem>
                            <MenuItem value="Placement">Placement</MenuItem>
                        </Select>
                    </FormControl>
                    <Button 
                        variant="outlined" 
                        onClick={handleMarkAllRead}
                        sx={{ height: 40 }}
                    >
                        Mark all as read
                    </Button>
                </Box>
            </Box>
            
            <Divider sx={{ mb: 3 }} />

            {loading ? (
                <Box display="flex" justifyContent="center" mt={5}><CircularProgress /></Box>
            ) : notifications.length === 0 ? (
                <Typography color="textSecondary" align="center" mt={5}>No notifications found.</Typography>
            ) : (
                notifications.map(n => (
                    <NotificationCard 
                        key={n.ID} 
                        notification={n} 
                        isRead={readIds.includes(n.ID)} 
                        markAsRead={markAsRead} 
                    />
                ))
            )}
        </Box>
    );
};

export default AllNotifications;
