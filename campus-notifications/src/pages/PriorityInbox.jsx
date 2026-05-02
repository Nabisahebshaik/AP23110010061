import React, { useEffect, useState } from 'react';
import { fetchNotifications } from '../api/api';
import NotificationCard from '../components/NotificationCard';
import { useReadStatus } from '../hooks/useReadStatus';
import { Typography, Box, CircularProgress, Select, MenuItem, FormControl, InputLabel, Divider } from '@mui/material';

const PriorityInbox = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const { readIds, markAsRead } = useReadStatus();
    
    const [limit, setLimit] = useState(10);
    const [filterType, setFilterType] = useState('');

    const getPriorityScore = (type) => {
        switch (type?.toLowerCase()) {
            case 'placement': return 3;
            case 'result': return 2;
            case 'event': return 1;
            default: return 0;
        }
    };

    const loadPriorityNotifications = async () => {
        setLoading(true);
        const data = await fetchNotifications();
        let allNotifications = data.notifications || [];

        let unread = allNotifications.filter(n => !readIds.includes(n.ID));

        if (filterType) {
            unread = unread.filter(n => n.Type === filterType);
        }

        unread.sort((a, b) => {
            const scoreA = getPriorityScore(a.Type);
            const scoreB = getPriorityScore(b.Type);

            if (scoreA !== scoreB) {
                return scoreB - scoreA;
            }
            return new Date(b.Timestamp) - new Date(a.Timestamp);
        });

        setNotifications(unread.slice(0, limit));
        setLoading(false);
    };

    useEffect(() => {
        loadPriorityNotifications();
    }, [readIds, limit, filterType]); 

    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2} flexWrap="wrap" gap={2}>
                <Typography variant="h5" fontWeight="600">
                    Priority Inbox
                </Typography>
                
                <Box display="flex" gap={2} flexWrap="wrap">
                    <FormControl size="small" sx={{ minWidth: 120, bgcolor: 'background.paper' }}>
                        <InputLabel>Show Top</InputLabel>
                        <Select
                            value={limit}
                            label="Show Top"
                            onChange={(e) => setLimit(e.target.value)}
                        >
                            <MenuItem value={10}>10</MenuItem>
                            <MenuItem value={15}>15</MenuItem>
                            <MenuItem value={20}>20</MenuItem>
                        </Select>
                    </FormControl>

                    <FormControl size="small" sx={{ minWidth: 150, bgcolor: 'background.paper' }}>
                        <InputLabel>Filter Type</InputLabel>
                        <Select
                            value={filterType}
                            label="Filter Type"
                            onChange={(e) => setFilterType(e.target.value)}
                        >
                            <MenuItem value=""><em>All Priority</em></MenuItem>
                            <MenuItem value="Placement">Placement</MenuItem>
                            <MenuItem value="Result">Result</MenuItem>
                            <MenuItem value="Event">Event</MenuItem>
                        </Select>
                    </FormControl>
                </Box>
            </Box>

            <Divider sx={{ mb: 3 }} />

            {loading ? (
                <Box display="flex" justifyContent="center" mt={5}><CircularProgress /></Box>
            ) : notifications.length === 0 ? (
                <Box mt={8} textAlign="center">
                    <Typography variant="h6" color="textSecondary" gutterBottom>All caught up!</Typography>
                    <Typography color="textSecondary">No priority notifications right now.</Typography>
                </Box>
            ) : (
                notifications.map(n => (
                    <NotificationCard 
                        key={n.ID} 
                        notification={n} 
                        isRead={false} 
                        markAsRead={markAsRead} 
                    />
                ))
            )}
        </Box>
    );
};

export default PriorityInbox;
