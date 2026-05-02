import { useState, useEffect } from 'react';

export const useReadStatus = () => {
    const [readIds, setReadIds] = useState([]);

    useEffect(() => {
        const stored = localStorage.getItem('read_notifications');
        if (stored) {
            setReadIds(JSON.parse(stored));
        }
    }, []);

    const markAsRead = (id) => {
        if (!readIds.includes(id)) {
            const newReadIds = [...readIds, id];
            setReadIds(newReadIds);
            localStorage.setItem('read_notifications', JSON.stringify(newReadIds));
        }
    };

    const markAllAsRead = (ids) => {
        const newReadIds = Array.from(new Set([...readIds, ...ids]));
        setReadIds(newReadIds);
        localStorage.setItem('read_notifications', JSON.stringify(newReadIds));
    }

    return { readIds, markAsRead, markAllAsRead };
};
