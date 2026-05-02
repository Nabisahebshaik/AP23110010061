import React from 'react';
import { Card, CardContent, Typography, Chip, Box, Badge } from '@mui/material';
import { Event, Assessment, Work } from '@mui/icons-material';

const NotificationCard = ({ notification, isRead, markAsRead }) => {
    const getTypeStyles = (type) => {
        switch (type?.toLowerCase()) {
            case 'event': 
                return { color: 'success', icon: <Event fontSize="small" /> };
            case 'result': 
                return { color: 'warning', icon: <Assessment fontSize="small" /> };
            case 'placement': 
                return { color: 'primary', icon: <Work fontSize="small" /> };
            default: 
                return { color: 'default', icon: null };
        }
    };

    const typeStyle = getTypeStyles(notification.Type);

    const formatTime = (isoString) => {
        const date = new Date(isoString);
        return date.toLocaleDateString('en-US', {
            month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
        });
    };

    return (
        <Badge
            color="error"
            variant="dot"
            invisible={isRead}
            sx={{ width: '100%', mb: 2, '& .MuiBadge-badge': { right: 12, top: 12 } }}
        >
            <Card 
                onClick={() => !isRead && markAsRead(notification.ID)}
                elevation={isRead ? 0 : 1}
                sx={{ 
                    width: '100%',
                    cursor: isRead ? 'default' : 'pointer',
                    backgroundColor: isRead ? '#fcfcfc' : '#ffffff',
                    border: isRead ? '1px solid #e0e0e0' : '1px solid #cce3f5',
                    borderLeft: isRead ? '4px solid #e0e0e0' : '4px solid #1976d2',
                    transition: '0.2s',
                    '&:hover': {
                        backgroundColor: isRead ? '#f5f5f5' : '#f0f7ff'
                    }
                }}
            >
                <CardContent>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={1.5}>
                        <Chip 
                            icon={typeStyle.icon} 
                            label={notification.Type} 
                            color={typeStyle.color}
                            size="small"
                            variant="outlined"
                        />
                        <Typography variant="caption" color="textSecondary">
                            {formatTime(notification.Timestamp)}
                        </Typography>
                    </Box>
                    <Typography 
                        variant="body1" 
                        sx={{ 
                            fontWeight: isRead ? 400 : 500,
                            color: isRead ? 'text.secondary' : 'text.primary',
                        }}
                    >
                        {notification.Message}
                    </Typography>
                </CardContent>
            </Card>
        </Badge>
    );
};

export default NotificationCard;
