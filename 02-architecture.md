02-architecture.md
BU-SEN 209 | Architectural Layers and Steps**  
Member Two  
Project: CampusRide – On-Demand Keke for Babcock University

 1. Shape-of-System Decision and Reason

Decision: Modular monolith (one Node.js + Express application with clear modules).

Reason: 
We are a team of two building an MVP. The main features are authentication, ride requests, matching, and trip status.  
- A pure monolith would mix all the code together.  
- Microservices would require deploying and monitoring several services — too much for two students.  
- A modular monolith gives us one deployable unit with clear boundaries. We can later extract a module (e.g. Matching) into its own service if it needs to scale separately.

ADR-001: Use a modular monolith.

2. Database Decision and Hosting Plan

Database: PostgreSQL

Why PostgreSQL:
- Ride data is relational (users, rides, drivers, trip history).
- We need transactions (example: when a driver accepts a ride, mark the driver as busy).
- Good documentation and free managed options exist.
- We can keep it behind the model layer so we can change it later if needed.

Hosting plan:
1. Push code to GitHub.  
2. Use a managed platform (Render or Railway).  
3. The platform builds and runs the Express app.  
4. Add a managed PostgreSQL database and set the connection string as an environment variable.  
5. Get a public HTTPS URL.

This removes server management so we can focus on features. We record this as **ADR-002: Use PostgreSQL on a managed platform.

3. What to Buy and What to Build

| Capability              | Decision | Why |
|-------------------------|----------|-----|
| Authentication          | Buy      | Security is hard to get right |
| Maps & Geolocation      | Buy      | Accurate location and distance calculation |
| Push notifications      | Buy      | Reliable delivery is specialised |
| Hosting + PostgreSQL    | Buy      | Less operational work for two students |
| Matching logic          | Build    | Core unique feature of CampusRide |
| Ride request & trip flow| Build    | This is the product |
| Validation & error handling | Build | Specific to our rules |

Rule: Build what makes CampusRide different. Buy what is common, risky, or already solved well by others.

4. Architecture Decision Records (Summary)

ADR-001: Use a modular monolith  
- Context: Team of two, MVP features, changing requirements.  
- Decision: One Node.js + Express app with clear modules.  
- Alternatives: Plain monolith or microservices.  
- Consequence: Simple to deploy; boundaries must be kept.  

ADR-002: Use PostgreSQL as the database 
- Context: Relational data (users, rides, trips).  
- Decision: PostgreSQL hosted as a managed service, behind the model layer.  
- Alternatives: Firebase Firestore or MongoDB.  
- Consequence: Strong joins and transactions; we manage schema migrations.
