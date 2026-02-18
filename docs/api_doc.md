# Clocking & Leave Management System API

**Version:** 1.0.0\
**Base URL:** https://your-domain.com/api\
**Content-Type:** application/json

------------------------------------------------------------------------

# 1. Overview

The Clocking & Leave Management API provides endpoints to:

-   Manage users (Employees, Managers, HR)
-   Authenticate users
-   Record attendance (Clock In / Clock Out)
-   Submit and manage leave requests

The API follows RESTful principles and communicates using JSON.

------------------------------------------------------------------------

# 2. Authentication

## 2.1 Login User

Authenticates a registered user.

**Endpoint** POST /loginUser

**Request Body**

``` json
{
  "email": "jane@example.com",
  "password": "123456"
}
```

**Success Response (200)**

``` json
{
  "message": "Login successful",
  "user": {
    "id": "69931b36fee8a6da4bfa4e49",
    "name": "Jane",
    "surname": "Doe",
    "userType": "employee",
    "department": "IT"
  }
}
```

------------------------------------------------------------------------

# 3. User Management

## 3.1 Create User

Creates a new system user.

**Endpoint** POST /users

**Request Body**

``` json
{
  "name": "Jane",
  "surname": "Doe",
  "email": "jane@example.com",
  "password": "123456",
  "userType": "employee",
  "department": "IT"
}
```

**Field Definitions**

  Field        Type     Required   Description
  ------------ -------- ---------- -----------------------
  name         string   Yes        First name
  surname      string   Yes        Last name
  email        string   Yes        Unique email
  password     string   Yes        User password
  userType     string   Yes        employee, manager, hr
  department   string   Yes        Department name

------------------------------------------------------------------------

## 3.2 Get All Users

**Endpoint** GET /users

Returns a list of all registered users.

------------------------------------------------------------------------

## 3.3 Delete User

**Endpoint** DELETE /users/:id

Deletes a user by ID.

------------------------------------------------------------------------

# 4. Attendance Management

## 4.1 Create Attendance Record

**Endpoint** POST /attendance

**Request Body**

``` json
{
  "userId": "69931b36fee8a6da4bfa4e49",
  "name": "Jane Doe",
  "date": "2026-02-16",
  "day": "Tuesday",
  "clockInTime": "08:00",
  "clockOutTime": "17:00",
  "clockIn": true,
  "clockOut": true
}
```

------------------------------------------------------------------------

## 4.2 Get Attendance by User ID

**Endpoint** GET /attendance/:userId

Returns all attendance records for a specific user.

------------------------------------------------------------------------

## 4.3 Update Attendance

**Endpoint** PUT /attendance/:attendanceId

Used to update attendance details such as clock-out time.

------------------------------------------------------------------------

# 5. Leave Management

## 5.1 Create Leave Request

**Endpoint** POST /leaveRequest

**Request Body**

``` json
{
  "userId": "69931caeaa02e73051a00b0c",
  "name": "Jane Doe",
  "department": "IT",
  "leaveType": "Annual",
  "startDate": "2026-03-01",
  "endDate": "2026-03-05",
  "reason": "Personal matters"
}
```

------------------------------------------------------------------------

## 5.2 Get All Leave Requests

**Endpoint** GET /leaveRequest

Returns all leave requests in the system.

------------------------------------------------------------------------

## 5.3 Update Leave Request

**Endpoint** PUT /leaveRequest/:leaveId

**Request Body**

``` json
{
  "managerApproval": "approved"
}
```

Approval status options: - pending - approved - rejected

------------------------------------------------------------------------

# 6. User Roles & Permissions

  Role       Capabilities
  ---------- -------------------------------------------------
  Employee   Clock in/out, view own attendance, submit leave
  Manager    Approve/reject leave requests
  HR         Manage users, monitor attendance, oversee leave

------------------------------------------------------------------------

# 7. HTTP Status Codes

  Code   Meaning
  ------ -----------------------
  200    Success
  201    Resource created
  400    Bad request
  401    Unauthorized
  404    Resource not found
  500    Internal server error

------------------------------------------------------------------------

# 8. Data Standards

-   Date format: YYYY-MM-DD
-   Time format: HH:mm
-   IDs are MongoDB ObjectIds
-   All requests must include header: Content-Type: application/json
