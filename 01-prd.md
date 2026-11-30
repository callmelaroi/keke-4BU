
BU-SEN 209
Project: keke–4BU - On-Demand Keke App for Babcock Universits

 1. Architectural Layer and Step

We are currently at the Application Architecture / High-Level Design** step.

After completing the PRD (problem definition and MVP scope), the next logical step is to decide the major layers of the system and how they will interact before writing code. This helps the team understand what we are building and why before choosing specific libraries or frameworks.

  2. Components of the Backend

The backend for CampusRide will have the following main components:

1. Authentication Service  
   Handles student and driver registration and login. Stores user role (passenger or driver).

2. Ride Request Service
   Receives a new ride request (pickup location + destination), stores it, and triggers matching.

3. Matching / Dispatch Service
   Finds the nearest available online driver and sends them the request.

4. Real-time Communication Layer
   Pushes notifications and live updates (request accepted, driver location, trip status) to the mobile apps.

5. Location Service
   Stores and updates driver locations while they are online, and passenger location at the time of request.

6. Trip Management Service
   Manages the status of a trip (Pending → Accepted → Started → Completed / Cancelled).

7. Database
   Stores users, ride requests, trip history, and driver availability.

  3. Why We Chose This Technology Approach

We chose a Backend-as-a-Service (Firebase) approach for the MVP instead of building a full custom backend from scratch.

Reasons:
- Faster to build for a student team with limited time.
- Built-in authentication, real-time database, and push notifications.
- Reduces the amount of server code we need to write and maintain.
- Free tier is sufficient for a campus pilot.
- Works well with Flutter (our planned mobile framework).

This allows us to focus more on the matching logic and user experience rather than infrastructure setup.
