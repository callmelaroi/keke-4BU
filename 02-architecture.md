02-architecture.md

BU-SEN 209  Second Assignment
Member Two
Project: CampusRide  Keke App for Babcock University

 1. Shape-of-System Decision and Reason

Decision: Client-Server with Real-time Database (Mobile App →
Firebase)

Reason:

CampusRide needs real-time features (driver location updates, instant
request notifications, and trip status changes). A traditional
request-response REST API alone would be slower and more complex for
these use cases.

Using Firebase (Firestore + Cloud Messaging) gives us real-time updates
out of the box. The mobile app (Flutter) communicates directly with
Firebase services. This shape is simpler and more suitable for an MVP
than building and hosting our own Node.js + WebSocket server.

2. Database Decision and How We Plan to Host It

Database Decision: Firebase Firestore (NoSQL document database)

Why:

-   Good for real-time location and status updates.
-   Flexible schema (easy to change as we learn during the pilot).
-   Built-in security rules for controlling who can read/write data.
-   Scales automatically for a campus-sized user base.

Hosting:

Fully hosted by Google (Firebase). We do not need to manage any servers.
The free Spark plan is enough for development and a small pilot. If the
app grows, we can move to the Blaze (pay-as-you-go) plan.

 3. What to Buy and What to Build

  -----------------------------------------------------------------------
  Item                    Decision                Reason
  ----------------------- ----------------------- -----------------------
  Authentication          Buy (Firebase Auth)     Saves time; handles
                                                  email/phone login
                                                  securely

  Real-time database      Buy (Firestore)         Hard and time-consuming
                                                  to build ourselves

  Push notifications      Buy (FCM)               Standard and reliable

  Maps & Geolocation      Buy (Google Maps SDK)   Accurate maps and
                                                  distance calculation

  Matching logic          Build                   Core unique feature of
                                                  the app

  Trip status flow        Build                   Specific to our ride
                                                  request process

  User interface          Build                   We control the
  (Flutter)                                       experience

  Basic trip history      Build                   Simple feature we can
                                                  implement ourselves
  -----------------------------------------------------------------------

Summary

We will buy infrastructure and platform services (authentication,
database, notifications, and maps) and build the business logic
(matching, trip flow, and the mobile app).
