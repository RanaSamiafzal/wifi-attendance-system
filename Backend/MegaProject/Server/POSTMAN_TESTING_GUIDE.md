# Complete Postman Testing Guide for Video, Subscription, and Like APIs

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Setup in Postman](#setup-in-postman)
3. [User Registration & Login (Required for Auth)](#user-registration--login-required-for-auth)
4. [Video APIs Testing](#video-apis-testing)
5. [Subscription APIs Testing](#subscription-apis-testing)
6. [Like APIs Testing](#like-apis-testing)
7. [Error Scenarios Testing](#error-scenarios-testing)

---

## Prerequisites

1. **Install Postman**: Download from https://postman.com/downloads
2. **Start your server**: Ensure your backend is running on `http://localhost:8000`
3. **Prepare test files**: Have ready:
   - A sample video file (MP4, less than 10MB for testing)
   - A sample image file (JPG/PNG, for thumbnail)

---

## Setup in Postman

### Step 1: Create Environment
1. Open Postman
2. Click **" Environments"** (right sidebar) → **"+"** to create new environment
3. Name it: `MegaProject Testing`
4. Add the following variables:

| Variable | Initial Value | Current Value |
|----------|---------------|---------------|
| `baseUrl` | `http://localhost:8000/api/v1` | `http://localhost:8000/api/v1` |
| `userAToken` | | |
| `userBToken` | | |
| `userAId` | | |
| `userBId` | | |
| `videoId` | | |
| `channelId` | | |
| `commentId` | | |
| `tweetId` | | |

5. Click **Save**
6. Select this environment from the dropdown (top-right corner)

### Step 2: Set Authorization for Requests
- For authenticated routes, add to Headers:
  - Key: `Authorization`
  - Value: `Bearer {{userAToken}}` (or `{{userBToken}}` as needed)

---

## User Registration & Login (Required for Auth)

All your APIs require JWT authentication. You need to create two users first.

### 1. Register User A (Will be the Channel Owner)

**Request:**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/users/register`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
    "username": "testuserA",
    "email": "testuserA@example.com",
    "password": "password123"
}
```

**Expected Response (201 Created):**
```json
{
    "statusCode": 201,
    "data": {
        "_id": "...",
        "username": "testuserA",
        "email": "testuserA@example.com",
        "avatar": "...",
        "createdAt": "..."
    },
    "message": "User registered successfully"
}
```

**Action:** Copy `_id` value and set it as `userAId` and `channelId` in environment

---

### 2. Login User A

**Request:**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/users/login`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
    "email": "testuserA@example.com",
    "password": "password123"
}
```

**Expected Response (200 OK):**
```json
{
    "statusCode": 200,
    "data": {
        "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        "refreshToken": "...",
        "user": {
            "_id": "...",
            "username": "testuserA",
            "email": "testuserA@example.com"
        }
    },
    "message": "User logged in successfully"
}
```

**Action:** Copy `accessToken` value and set it as `userAToken` in environment

---

### 3. Register User B (Will Subscribe to User A's Channel)

**Request:**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/users/register`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
    "username": "testuserB",
    "email": "testuserB@example.com",
    "password": "password123"
}
```

**Expected Response (201 Created):**
```json
{
    "statusCode": 201,
    "data": {
        "_id": "...",
        "username": "testuserB",
        "email": "testuserB@example.com"
    },
    "message": "User registered successfully"
}
```

**Action:** Copy `_id` value and set it as `userBId` in environment

---

### 4. Login User B

**Request:**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/users/login`
- **Headers:** `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
    "email": "testuserB@example.com",
    "password": "password123"
}
```

**Expected Response (200 OK):**
```json
{
    "statusCode": 200,
    "data": {
        "accessToken": "...",
        "refreshToken": "...",
        "user": {
            "_id": "...",
            "username": "testuserB"
        }
    },
    "message": "User logged in successfully"
}
```

**Action:** Copy `accessToken` value and set it as `userBToken` in environment

---

## Video APIs Testing

### 1. POST - Publish a Video

**Request:**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/videos/`
- **Headers:**
  - `Authorization: Bearer {{userAToken}}`
- **Body (form-data):**

| Key | Type | Value |
|-----|------|-------|
| `title` | Text | `My First Test Video` |
| `description` | Text | `This is a test video description` |
| `videoFile` | File | [Select your video file] |
| `thumbnail` | File | [Select your thumbnail image] |

**Expected Response (201 Created):**
```json
{
    "statusCode": 201,
    "data": {
        "title": "My First Test Video",
        "description": "This is a test video description",
        "videoFile": "https://res.cloudinary.com/...",
        "thumbnail": "https://res.cloudinary.com/...",
        "duration": 120,
        "owner": "...",
        "views": 0,
        "isPublished": true,
        "_id": "...",
        "createdAt": "..."
    },
    "message": "Video published successfully"
}
```

**Action:** Copy `_id` value and set it as `videoId` in environment

---

### 2. GET - Get All Videos

**Request:**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/videos/?page=1&limit=10`
- **Headers:**
  - `Authorization: Bearer {{userAToken}}`

**Query Parameters:**
- `page` (optional, default: 1)
- `limit` (optional, default: 10)
- `query` (optional, for searching by title/description)
- `sortBy` (optional, default: createdAt)
- `sortType` (optional, default: asc)
- `userId` (optional, filter by owner)

**Expected Response (200 OK):**
```json
{
    "statusCode": 200,
    "data": {
        "docs": [
            {
                "_id": "...",
                "title": "My First Test Video",
                "description": "...",
                "videoFile": "...",
                "thumbnail": "...",
                "duration": 120,
                "views": 0,
                "owner": {
                    "_id": "...",
                    "username": "testuserA",
                    "avatar": "..."
                },
                "createdAt": "..."
            }
        ],
        "totalDocs": 1,
        "limit": 10,
        "page": 1,
        "totalPages": 1,
        "hasPrevPage": false,
        "hasNextPage": false
    },
    "message": "Videos fetched successfully"
}
```

---

### 3. GET - Get Video By ID

**Request:**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/videos/{{videoId}}`
- **Headers:**
  - `Authorization: Bearer {{userAToken}}`

**Expected Response (200 OK):**
```json
{
    "statusCode": 200,
    "data": {
        "_id": "...",
        "title": "My First Test Video",
        "description": "...",
        "videoFile": "https://...",
        "thumbnail": "https://...",
        "duration": 120,
        "views": 1,
        "owner": {
            "_id": "...",
            "username": "testuserA",
            "avatar": "..."
        },
        "isPublished": true,
        "createdAt": "..."
    },
    "message": "Video fetched successfully"
}
```

**Note:** Each call increments the `views` count by 1

---

### 4. PATCH - Update Video

**Request:**
- **Method:** `PATCH`
- **URL:** `{{baseUrl}}/videos/{{videoId}}`
- **Headers:**
  - `Authorization: Bearer {{userAToken}}`
- **Body (form-data):**

| Key | Type | Value |
|-----|------|-------|
| `title` | Text | `Updated Video Title` |
| `thumbnail` | File | [Select new thumbnail image] |

**Expected Response (200 OK):**
```json
{
    "statusCode": 200,
    "data": {
        "_id": "...",
        "title": "Updated Video Title",
        "description": "...",
        "thumbnail": "https://...",
        ...
    },
    "message": "Video details updated successfully"
}
```

---

### 5. PATCH - Toggle Publish Status

**Request:**
- **Method:** `PATCH`
- **URL:** `{{baseUrl}}/videos/{{videoId}}/toggle-publish`
- **Headers:**
  - `Authorization: Bearer {{userAToken}}`

**Expected Response (200 OK):**
```json
{
    "statusCode": 200,
    "data": "Video unpublished successfully",
    "message": "Video unpublished successfully"
}
```

**Note:** Call again to publish it back

---

### 6. DELETE - Delete Video

**Request:**
- **Method:** `DELETE`
- **URL:** `{{baseUrl}}/videos/{{videoId}}`
- **Headers:**
  - `Authorization: Bearer {{userAToken}}`

**Expected Response (200 OK):**
```json
{
    "statusCode": 200,
    "data": null,
    "message": "Video deleted successfully"
}
```

**⚠️ Warning:** After deletion, you'll need to publish a new video to continue testing!

---

## Subscription APIs Testing

### 1. POST - Subscribe to a Channel (User B subscribes to User A)

**Request:**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/subscription/c/{{channelId}}/toggle`
- **Headers:**
  - `Authorization: Bearer {{userBToken}}`

**Expected Response (201 Created):**
```json
{
    "statusCode": 201,
    "data": {
        "subscriber": "...",
        "channel": "...",
        "_id": "...",
        "createdAt": "..."
    },
    "message": "Subscribed successfully"
}
```

---

### 2. GET - Get Channel Subscribers (View User A's subscribers)

**Request:**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/subscription/c/{{channelId}}`
- **Headers:**
  - `Authorization: Bearer {{userAToken}}`

**Expected Response (200 OK):**
```json
{
    "statusCode": 200,
    "data": {
        "subscribers": [
            {
                "_id": "...",
                "createdAt": "...",
                "subscriber": {
                    "subscriber._id": "...",
                    "subscriber.username": "testuserB",
                    "subscriber.avatar": "..."
                }
            }
        ],
        "totalSubscriber": 1
    },
    "message": "Subscribers list fetched successfully"
}
```

---

### 3. GET - Get Subscribed Channels (View User B's subscriptions)

**Request:**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/subscription/u/{{userBId}}`
- **Headers:**
  - `Authorization: Bearer {{userBToken}}`

**Expected Response (200 OK):**
```json
{
    "statusCode": 200,
    "data": [
        {
            "subscribedAt": "...",
            "channel": {
                "_id": "...",
                "username": "testuserA",
                "avatar": "..."
            }
        }
    ],
    "message": "Subscribed Channel fetched successfully"
}
```

---

### 4. POST - Unsubscribe from a Channel

**Request:**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/subscription/c/{{channelId}}/toggle`
- **Headers:**
  - `Authorization: Bearer {{userBToken}}`

**Expected Response (200 OK):**
```json
{
    "statusCode": 200,
    "data": null,
    "message": "Unsubscribed successfully"
}
```

**Verification:** Call GET channel subscribers again to confirm count is 0

---

## Like APIs Testing

First, create a new video and note its ID. Then test the like functionality.

### 1. POST - Toggle Video Like (Like a Video)

**Request:**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/like/toggle/v/{{videoId}}`
- **Headers:**
  - `Authorization: Bearer {{userAToken}}`

**Expected Response (201 Created):**
```json
{
    "statusCode": 201,
    "data": {
        "video": "...",
        "likeBy": "...",
        "_id": "...",
        "createdAt": "..."
    },
    "message": "Liked video successfully"
}
```

---

### 2. POST - Toggle Video Like (Unlike a Video)

**Request:**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/like/toggle/v/{{videoId}}`
- **Headers:**
  - `Authorization: Bearer {{userAToken}}`

**Expected Response (200 OK):**
```json
{
    "statusCode": 200,
    "data": null,
    "message": "removed video like successfully"
}
```

---

### 3. GET - Get Liked Videos

**Request:**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/like/videos`
- **Headers:**
  - `Authorization: Bearer {{userAToken}}`

**Expected Response (200 OK):**
```json
{
    "statusCode": 200,
    "data": [
        {
            "_id": "...",
            "video": {
                "_id": "...",
                "title": "...",
                "thumbnail": "...",
                "videoFile": "..."
            },
            "createdAt": "..."
        }
    ],
    "message": "Liked videos fetched successfully"
}
```

---

### 4. POST - Toggle Comment Like

**Prerequisites:** Create a comment first (use Comment APIs)

**Request:**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/like/toggle/c/{{commentId}}`
- **Headers:**
  - `Authorization: Bearer {{userAToken}}`

**Expected Response (201 Created):**
```json
{
    "statusCode": 201,
    "data": {
        "comment": "...",
        "likeBy": "...",
        "_id": "...",
        "createdAt": "..."
    },
    "message": "Liked comment successfully"
}
```

---

### 5. POST - Toggle Tweet Like

**Prerequisites:** Create a tweet first (use Tweet APIs)

**Request:**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/like/toggle/t/{{tweetId}}`
- **Headers:**
  - `Authorization: Bearer {{userAToken}}`

**Expected Response (201 Created):**
```json
{
    "statusCode": 201,
    "data": {
        "tweet": "...",
        "likeBy": "...",
        "_id": "...",
        "createdAt": "..."
    },
    "message": "Liked comment successfully"
}
```

---

## Error Scenarios Testing

### 1. Access Video API Without Authentication

**Request:**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/videos/`
- **Headers:** (No Authorization header)

**Expected Response (401 Unauthorized):**
```json
{
    "statusCode": 401,
    "data": null,
    "message": "Unauthorized request"
}
```

---

### 2. Get Video with Invalid ID

**Request:**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/videos/invalid-video-id`
- **Headers:**
  - `Authorization: Bearer {{userAToken}}`

**Expected Response (400 Bad Request):**
```json
{
    "statusCode": 400,
    "data": null,
    "message": "Invalid video ID"
}
```

---

### 3. Subscribe to Own Channel

**Request:**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/subscription/c/{{channelId}}/toggle`
- **Headers:**
  - `Authorization: Bearer {{userAToken}}` (User A trying to subscribe to own channel)

**Expected Response (400 Bad Request):**
```json
{
    "statusCode": 400,
    "data": null,
    "message": "You cannot subscribe to your channel"
}
```

---

### 4. Get Non-existent Video

**Request:**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/videos/000000000000000000000000`
- **Headers:**
  - `Authorization: Bearer {{userAToken}}`

**Expected Response (404 Not Found):**
```json
{
    "statusCode": 404,
    "data": null,
    "message": "Video not found"
}
```

---

### 5. Delete Another User's Video

**Request:**
- **Method:** `DELETE`
- **URL:** `{{baseUrl}}/videos/{{videoId}}`
- **Headers:**
  - `Authorization: Bearer {{userBToken}}` (User B trying to delete User A's video)

**Expected Response (400 Bad Request):**
```json
{
    "statusCode": 400,
    "data": null,
    "message": "Video not found"
}
```

---

### 6. Publish Video Without Files

**Request:**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/videos/`
- **Headers:**
  - `Authorization: Bearer {{userAToken}}`
- **Body (form-data):**

| Key | Type | Value |
|-----|------|-------|
| `title` | Text | `Test Video` |
| `description` | Text | `Test Description` |
| `videoFile` | File | [Leave empty] |
| `thumbnail` | File | [Leave empty] |

**Expected Response (400 Bad Request):**
```json
{
    "statusCode": 400,
    "data": null,
    "message": "Video file is required"
}
```

---

## Quick Testing Checklist

Use this checklist to ensure all APIs are tested:

### Video APIs
- [ ] Publish video with valid data
- [ ] Publish video without files (error)
- [ ] Get all videos with pagination
- [ ] Get all videos with search query
- [ ] Get video by valid ID
- [ ] Get video by invalid ID (error)
- [ ] Update video title and thumbnail
- [ ] Update another user's video (error)
- [ ] Toggle publish status
- [ ] Delete own video
- [ ] Delete another user's video (error)

### Subscription APIs
- [ ] Subscribe to another user's channel
- [ ] Subscribe to own channel (error)
- [ ] Get channel subscribers
- [ ] Get subscribed channels
- [ ] Unsubscribe from channel
- [ ] Get subscribers with invalid channel ID (error)

### Like APIs
- [ ] Like a video
- [ ] Unlike a video
- [ ] Get liked videos
- [ ] Like a comment
- [ ] Unlike a comment
- [ ] Like a tweet
- [ ] Unlike a tweet
- [ ] Like with invalid video ID (error)

---

## Tips for Testing

1. **Use Environment Variables:** Always use `{{variableName}}` instead of hardcoding IDs
2. **Check Response Status:** Ensure you're getting the correct status codes (200, 201, 400, 401, 404)
3. **Test Both Success and Error Cases:** Don't just test happy paths
4. **Verify Database Changes:** Check MongoDB to confirm data is being created/modified/deleted
5. **Test Pagination:** Use different page/limit values to test pagination
6. **Test Authorization:** Try accessing protected routes without token
7. **Clean Up:** Delete test data after testing

---

## Import Postman Collection (Optional)

I've already created a `postman-collection.json` file in your project root. You can import it:

1. Open Postman
2. Click **"Import"** (top-left)
3. Select the `postman-collection.json` file
4. The collection with all test requests will be imported

**Note:** You'll still need to manually set environment variables after logging in.

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Unauthorized" error | Ensure `userAToken` is set in environment and include `Authorization: Bearer {{userAToken}}` header |
| "Invalid video ID" | Make sure you're using a valid MongoDB ObjectId (24 characters) |
| File upload fails | Check file size limit in your multer configuration |
| Can't publish video | Verify Cloudinary credentials in your `.env` file |
| Subscription not working | Ensure you're using userBToken to subscribe to userA's channel |

