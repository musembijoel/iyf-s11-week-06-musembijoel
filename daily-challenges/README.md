# Daily Challenges - Week 06: Asynchronous Javascript

### Day 1 : Delayed Promises
**File:**  `day1-delayed-promise.js`

Created a `delay(ms)` function that returns a promise resolving after the specified milliseconds.

**Key Concept:** Understanding Promise creation and setTimeout integration.

---

### Day 2: Promise Chain
**File:** `day2-promise-chain.js`

Created 3 functions returning promises with random delays, chained them sequentially and measured totalexecution time.

**Key Concepts:**
- Promise chaining
- Performance measurementwith `console.timne()`
- Sequential async operations

---

### Day 3: Error  Handling
**File:**  `day3-error-handling.js`

Built a robust user fetching function that gracefully handles 404 errors by returning a default user object instead of throwing.

**Key Concepts**
- Try/catch with async/await
- Graceful degradation
- Fallback pattern

---

### Day 4: Rewrite with Async/Await
**File:** `day4-rewrite-async-await.js`

Converted callback-based code from lesson 11 into clean async/await syntax.

**Key Concepts:**
- Callbackto Promise conversion
- Async/await syntax benefits
- Code readeability improvements

---

### Day 5: Parallel Fetches
**File:**  `day5-parallel-fetches.js`

Fetched data from 3 different API endpoints simultaneously using `Promise.allSettle)` to handle both successes and failures

**Key Concepts:**
-  `Promise.allSettled()`  vs  `Promise.all()`
- Parallel vs sequential execution
- Handling partial failures

---

## How to Run

Each challenge can be run in a browser console or Node.js environment:

```javascript
// copy and paste into browser console
// Or run with Node.js
node day1-delayed-promise.js
node day2-promise-chain.js
node day3-error-handling.js
node day4-rewrite-async-await.js
node day5-pararllel-fetches.js
```

##Learning outcomes

By completing these challenges, I have mastered;
- [ ] Creating and consuming promises
- [ ] Chaining async operations
- [ ] Robust error handling patterns
- [ ] Converting callbacks to async/await
- [ ] Parallel async operations with proper error handling.
