# Assignment 3: Messaging API (Users & Messages CRUD)

**Student:** Nurkhan Kuanyshov  
**Group:** SE-2431  

---

## 1. Project Overview

This project is a backend **REST API** for a messaging system.  
It allows users to be created, updated, deleted, and to exchange messages with each other.

The project demonstrates:  
- Full **CRUD operations** for users and messages  
- **MongoDB relationships** using ObjectId references  
- **Data population** using Mongoose  
- **Soft delete logic** for users  
- API testing via **Postman**

All data is stored in **MongoDB Atlas**.

---

## 2. Technologies Used

- Node.js  
- Express.js  
- MongoDB Atlas  
- Mongoose  
- Dotenv  
- CORS  
- Postman  

---

## 3. Features

### 3.1 Users Management (CRUD)

Each user contains the following fields:

| Field | Description |
|-------|------------|
| username | User display name |
| email | User email |
| status | "online" or "offline" |
| isDeleted | Soft delete flag |
| createdAt | Timestamp of creation |
| updatedAt | Timestamp of last update |

### 3.2 Messages Management (CRUD)

Messages are exchanged between users.

| Field | Description |
|-------|------------|
| sender | Reference to User (sender) |
| receiver | Reference to User (receiver) |
| text | Message content |
| chatId | Chat identifier |
| isRead | Read status |
| edited | Edited flag |
| createdAt | Timestamp of creation |
| updatedAt | Timestamp of last update |

Relationships are implemented using **ObjectId references** and populated using `.populate()`.

---

## 4. API Endpoints

### 4.1 Users API

1. Create user

**POST**
```http://localhost:3000/users```

**Body**
```
{
  "username": "Nurkhan",
  "email": "nurhan@mail.com"
}
```
**Result:**

![Post user](postman_screens/post_user.png)

2. Get all users

**GET** ```http://localhost:3000/users```


**Result:**
![get all users](postman_screens/get_users.png)

3. Get user by ID

**GET** ```http://localhost:3000/users/:id```

**Result:**
![get user by id](postman_screens/get_user_byid.png)

4. Update user
**PUT** ```http://localhost:3000/users/:id```

**Body:**

```
{
  "username": "Nurkhanchik",
  "status": "online"
}
```
**Result:**
![put user](postman_screens/put_user.png)

5. Delete user

**DELETE** ```http://localhost:3000/users/:id```

Instead of removing the user completely:
- isDeleted is set to true
- username becomes "Deleted user"

**Result:**
![delete user](postman_screens/delete_user.png)

### 4.2 Messages API

1. Create message

**POST** ```http://localhost:3000/messages```

**Body:**
```
{
  "sender": "USER_ID_1",
  "receiver": "USER_ID_2",
  "text": "Hello, how are you?",
  "chatId": "chat_1"
}
```

**Result:**
![message post](postman_screens/post_message.png)

2. Get all messages

**GET** ```http://localhost:3000/messages```

**Result:**
![get all messages](postman_screens/get_messages.png)

3. Get message by ID

**GET** ```http://localhost:3000/messages/:id```

**Result:**
![get message by id](postman_screens/get_message_byid.png)

4. Update message 
**PUT** ```http://localhost:3000/messages/:id```

**Body:**
```
{
  "text": "Edited message text"
}
```
**Automatically sets:**
```
"edited": true
```
**Result:**

![put message](postman_screens/put_message.png)

5. Delete message
**DELETE** ```http://localhost:3000/messages/:id```

## 5. Project Setup

### 5.1 Prerequisites
* **Node.js** installed
* **MongoDB Atlas** account
* **Postman** (for testing)

### 5.2 Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-repo/assignment3web2.git
   ```
2. **Install dependencies:**
```
npm install
```

3. **Create .env file in the root directory:**
```
PORT=3000
MONGO_URI=your_mongodb_atlas_connection_string
```

4. **Start the server:**
```node server.js```

5. **Server will run at:**
```
http://localhost:3000
```

## 6. Project Structure
```
assignment3web2/
│
├─ models/
│   ├─ User.js        # User schema
│   └─ Message.js     # Message schema
│
│
├─ .env               # Environment variables
├─ server.js          # Express server & routes
├─ package.json
└─ README.md
```

## 7. Error Handling
| Case | Response |
| :--- | :--- |
| **Missing required fields** | `{ "message": "Missing required fields" }` |
| **User not found** | `{ "message": "User not found" }` |
| **Message not found** | `{ "message": "Message not found" }` |
| **Invalid ID** | `Mongoose Cast Error` |

## 8. Conclusion

Through this project, I learned and applied the following skills:

* **Building a REST API** with Express.js.
* **Connecting and working with MongoDB Atlas**.
* **Designing schemas and relationships** using Mongoose.
* **Implementing full CRUD operations**.
* **Using soft delete logic** for users.
* **Populating referenced documents**.
* **Testing API endpoints** using Postman.
* **Handling errors and validation** properly.
* **Structuring a backend project** professionally.