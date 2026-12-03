
BU-SEN 209 | Architectural Layers and Steps 
Isiguzoro Ekeledilichukwu Godwin 25/1643
Project: Keke4Bu – On-Demand Keke for Babcock University

  1. Architectural Layer and Step

We are at the high-level architecture design step (after the PRD).

A layer is a part of the backend that has one clear job. Requests always pass through the layers in the same order.  
A step is one action that happens to a request as it moves through those layers.

CampusRide uses five layers:

1. Routes  
2. Middleware  
3. Controller  
4. Model  
5. Database  

 2. One Request, Six Steps (Ada-style Story)

Student requests a keke: POST /api/rides

| Step | Layer       | What happens |
|------|-------------|--------------|
| 1    | Routes      | Request is matched to the ride controller |
| 2    | Middleware  | Checks that the student is logged in and validates pickup + destination |
| 3    | Controller  | Receives the valid request and calls the model |
| 4    | Model       | Prepares the ride data and runs INSERT into rides table |
| 5    | Database    | PostgreSQL stores the row and generates an ID |
| 6    | Controller  | Sends 201 Created with the ride details as JSON |

If the destination is missing or the student is not logged in, the request is rejected at step 2. The database is never touched.

 3. Components of the Backend

| Component            | Main job                                      | Notes |
|----------------------|-----------------------------------------------|-------|
| Authentication       | Register/login students and drivers          | Role-based (passenger or driver) |
| Ride Requests        | Create and store a new ride request          | Pickup location + destination |
| Matching / Dispatch  | Find nearest available online driver         | Core logic of the app |
| Real-time Updates    | Push status and location changes             | Driver accepts, trip progress |
| Trip Management      | Move trip through statuses                   | Pending → Accepted → Started → Completed |
| Shared concerns      | Validation, error handling, logging          | Used by every component |

A single ride request touches Authentication (is the student logged in?), Ride Requests (save it), and Matching (find a driver).

 4. Why We Chose This Technology Approach

We chose Node.js + Express as a modular monolith.

- Both team members already know JavaScript, so we can build features instead of learning a new language.
- Express gives clear routes, middleware, and controllers — perfect for practicing layers and steps.
- A modular monolith keeps the system simple for a two-person team while still separating Auth, Rides, Matching, and Trips into clear modules.
- It works well with PostgreSQL for relational ride and user data.

This approach lets us focus on the matching logic and trip flow while still following a proper layered structure.
