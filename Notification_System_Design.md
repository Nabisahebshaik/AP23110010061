# Stage 1

## Notification System Design

### Approach

The problem requires a system that handles a high volume of incoming notifications but prioritizes them to ensure users don't miss important updates. The criteria for prioritizing are:
1. **Notification Type Weight**: `Placement > Result > Event`. I assigned explicit numeric weights: Placement (3), Result (2), Event (1).
2. **Recency**: The more recent the notification, the higher it should rank among notifications of the same weight.

To maintain the top 10 efficiently without relying on a database query, we can employ an in-memory Min-Heap (or Priority Queue). 

#### Efficient Real-Time Handling
1. **Initial Load**: Upon initialization or when loading the batch, we read all active notifications.
2. **Priority Heap**:
   - We construct a Min-Heap of size `n` (in this case, 10).
   - For every incoming notification, we compare its priority (Weight + Timestamp) to the root of the Min-Heap (which represents the 10th highest priority notification, i.e., the lowest priority among the top 10).
   - If the new notification has a higher priority than the root, we pop the root and insert the new notification, maintaining the size of the heap at exactly 10.
3. **Time Complexity**: Inserting into a heap of fixed size `k` (where `k=10`) takes `O(log k)` time. For `N` incoming notifications, the total time complexity is `O(N log k)`. Since `k=10` is constant, the effective time complexity is `O(N)`, making it highly efficient. Space complexity is `O(k)`, which is constant `O(1)` space overhead.
4. **Data Retrieval**: At any point, the Priority Inbox simply reads the items from the Priority Queue to display them to the user.

*(Note: The current JavaScript snippet demonstrates the sorting logic via Array sorting `O(N log N)` which is sufficient for simple batch fetches from the API, but for continuous real-time streams, the Min-Heap approach described above is the optimal and efficient system design.)*
