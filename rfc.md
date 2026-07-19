### Stephi Lyou
## Project 1: Newsfeed RFC

# MVP Technical Problem Statement

The goal is to build a small end-to-end Newsfeed system that utilizes Next.js and Typescript for the frontend, GraphQL for the backend, and SQLite for the database. 

The key requirements for this application are:
- View posts in a paginated and reverse chronological ordered feed
- Open and read post details
- Create/edit/delete a post
- Like or unlike a post

The application must have a responsive UI, well-structured API, and be reliable in non-ideal conditions such as network latency, rapid user interactions, and more. 

This implies that there must be:
- Clear ownership of state across the three boundaries (UI, server, and database)
- No duplicate posts in the feed
- Consistent cache behavior
- Error handling of stale requests
- Race condition safe

# System Diagram

![System Diagram](system_diagram.jpg)

The system has three boundaries: UI, server, and database. The UI owns the presentation and temporary interaction state. The server owns the validation and error handling. The database owns the canonical post and like data. All three of these boundaries work together to create a functional application.

# Data Model

Post Schema:
- id (ID)
- title (string)
- content (string)
- author (string)
- createdAt (timestamp)
- likecount (int)

Like Schema:
- id (ID)
- postID (ID)
- userIdentifier (string)
- UNIQUE(postID, userIdentifier)

Because there is no user authentication, to ensure that a user can only like each post once, there is a userIdentifier string that will be generated using a session ID. 

To implement pagination, you can use the SQL query as shown below. This selects all posts and orders them by createdAt column in descending order. It checks the timestamp of the last post on the previous page to determine the new set of 5 posts to show. This is know as cursor-based pagination. This method is consistent as opposed to offset-based pagination which can cause posts to be skipped or duplicated if a new post is added or deleted. 

SELECT * FROM posts WHERE createdAt < ______ ORDER BY createdAt DESC LIMIT 6

# GraphQL API

Queries:
- feed(cursor): gets 5 posts for a page based on the cursor
- post(id): gets a single post by postID

Mutations:
- createPost(title, content, author): adds a new post with the required fields
- updatePost(id, title?, content?, author?): updates an existing post by postID
- deletePost(id): removes a post by postID
- toggleLike(id, user): updates the like status of a post based on postID and userIdentifier

# State Boundaries

The state boundaries and transfers are illustrated in the System Diagram. 

# Failure Modes

1. Overlapping pagination can cause duplicate posts to show in the feed. To mitigate this failure, a cursor-based pagination will be implemented which uses a pointer that refers to a value in the database. The pointer is used as a reference to determine which posts to display next. The frontend will merge pages by postID to ensure that there are no duplicates. 
2. Rapid like/unlike can cause race conditions and lead to inaccurate counts. To mitigate this failure, the like schema has a unique constraint UNIQUE(postID, userIdentifier) to prevent duplicate likes. The frontend will disable the like button while mutation is in a loading state.
3. A slow network can cause the UI to freeze and continously load. To mitigate this failure, a request timeout will be implemented. If it timesout, an error and retry button will popup on the page. 

# Non-Goals

Features that are out of scope are:
- User authentication
- Real-time updates
- Comments
- Followers
- Ranking
- Notifications