const { logInfo, logError } = require('./logging_middleware');

async function fetchNotifications() {
    logInfo('Fetching notifications from API...');
    try {
        const token = process.env.API_TOKEN || 'test-token';
        const response = await fetch('http://20.207.122.201/evaluation-service/notifications', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        logInfo(`Successfully fetched ${data.notifications.length} notifications`);
        return data.notifications;
    } catch (error) {
        logError('Failed to fetch notifications', error);
        return [];
    }
}

function getPriorityScore(type) {
    switch (type.toLowerCase()) {
        case 'placement': return 3;
        case 'result': return 2;
        case 'event': return 1;
        default: return 0;
    }
}

function processNotifications(notifications) {
    logInfo('Processing and sorting notifications...');
    notifications.sort((a, b) => {
        const scoreA = getPriorityScore(a.Type);
        const scoreB = getPriorityScore(b.Type);

        if (scoreA !== scoreB) {
            return scoreB - scoreA; // Descending by priority
        }

        // If priority is same, sort by recency (Timestamp descending)
        const timeA = new Date(a.Timestamp).getTime();
        const timeB = new Date(b.Timestamp).getTime();
        return timeB - timeA;
    });

    const top10 = notifications.slice(0, 10);
    logInfo('Successfully processed top 10 notifications');
    return top10;
}

async function runStage1() {
    logInfo('Starting Stage 1 priority inbox execution...');
    const notifications = await fetchNotifications();
    if (!notifications || notifications.length === 0) {
        console.log('No notifications found or error fetching.');
        return;
    }
    
    const top10 = processNotifications(notifications);
    
    console.log('\n--- TOP 10 PRIORITY NOTIFICATIONS ---');
    top10.forEach((n, index) => {
        console.log(`${index + 1}. [${n.Type}] ${n.Message} (${n.Timestamp})`);
    });
    logInfo('Stage 1 execution completed.');
}

runStage1();
