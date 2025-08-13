# Student Management System - JsonPowerDatabase

A modern, responsive web application for managing student records using JsonPowerDatabase (JPDB) from Login2Xplore. This project demonstrates CRUD operations with a clean, professional interface.

## Features

- **Student Registration**: Add new students with roll number, name, class, and email
- **Real-time Validation**: Automatic validation and duplicate checking
- **Search Functionality**: Find students by roll number
- **Update Records**: Edit existing student information
- **Delete Records**: Remove students from the database
- **View All Students**: Display all students in a responsive table
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop devices

## Technology Stack

- **Frontend**: HTML5, CSS3 (Tailwind CSS), Vanilla JavaScript
- **Backend**: JsonPowerDatabase (JPDB) REST API
- **Design**: Modern glass-morphism UI with smooth animations

## Setup Instructions

### 1. Get JsonPowerDatabase Account
1. Visit [Login2Xplore](https://login2explore.com/jpdb/)
2. Sign up for a free account
3. Get your Connection Token from the dashboard

### 2. Configure the Application
1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/jpdb-student-management.git
   cd jpdb-student-management
   ```

2. Open `js/jpdb-commons.js` and replace `YOUR_CONNECTION_TOKEN_HERE` with your actual JPDB connection token:
   ```javascript
   const connToken = 'your-actual-connection-token-here';
   ```

3. Open `index.html` in your browser or use a local server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server
   ```

### 3. Database Schema
The application uses the following schema:
- **Database Name**: SCHOOL-DB
- **Relation Name**: STUDENT-TABLE
- **Primary Key**: rollNo

**Student Record Structure**:
```json
{
  "rollNo": "string",
  "fullName": "string",
  "class": "string",
  "email": "string"
}
```

## API Endpoints for Testing

### Base Configuration
- **Base URL**: `http://api.login2explore.com:5577`
- **IRL Endpoint**: `/api/irl` (for GET operations)
- **IML Endpoint**: `/api/iml` (for PUT, UPDATE, REMOVE operations)
- **Content-Type**: `application/json`

### 1. Create Student (PUT)
**Endpoint**: `POST http://api.login2explore.com:5577/api/iml`

**Request Body**:
```json
{
  "token": "your-connection-token",
  "dbName": "SCHOOL-DB",
  "cmd": "PUT",
  "rel": "STUDENT-TABLE",
  "jsonStr": {
    "rollNo": "101",
    "fullName": "John Doe",
    "class": "12-A",
    "email": "john.doe@example.com"
  }
}
```

### 2. Get Student by Roll Number (GET_BY_KEY)
**Endpoint**: `POST http://api.login2explore.com:5577/api/irl`

**Request Body**:
```json
{
  "token": "your-connection-token",
  "dbName": "SCHOOL-DB",
  "cmd": "GET_BY_KEY",
  "rel": "STUDENT-TABLE",
  "jsonStr": {
    "rollNo": "101"
  }
}
```

### 3. Update Student (UPDATE)
**Endpoint**: `POST http://api.login2explore.com:5577/api/iml`

**Request Body**:
```json
{
  "token": "your-connection-token",
  "dbName": "SCHOOL-DB",
  "cmd": "UPDATE",
  "rel": "STUDENT-TABLE",
  "jsonStr": {
    "rollNo": "101",
    "fullName": "John Smith",
    "class": "12-B",
    "email": "john.smith@example.com"
  }
}
```

### 4. Delete Student (REMOVE)
**Endpoint**: `POST http://api.login2explore.com:5577/api/iml`

**Request Body**:
```json
{
  "token": "your-connection-token",
  "dbName": "SCHOOL-DB",
  "cmd": "REMOVE",
  "rel": "STUDENT-TABLE",
  "jsonStr": {
    "rollNo": "101"
  }
}
```

### 5. Get All Students (GET_ALL)
**Endpoint**: `POST http://api.login2explore.com:5577/api/irl`

**Request Body**:
```json
{
  "token": "your-connection-token",
  "dbName": "SCHOOL-DB",
  "cmd": "GET_ALL",
  "rel": "STUDENT-TABLE"
}
```

## Testing with Talend API Tester

### Setup Talend API Tester
1. Install Talend API Tester extension in your browser
2. Create a new project called "JPDB Student Management"
3. Set up the following environment variables:
   - `baseUrl`: `http://api.login2explore.com:5577`
   - `token`: `your-connection-token-here`
   - `dbName`: `SCHOOL-DB`
   - `relName`: `STUDENT-TABLE`

### Test Scenarios

#### Scenario 1: Create Student
1. **Request**: POST `{{baseUrl}}/api/iml`
2. **Headers**: `Content-Type: application/json`
3. **Body**: Use the PUT request body from above
4. **Expected Response**: Status 200 with success message

#### Scenario 2: Retrieve Student
1. **Request**: POST `{{baseUrl}}/api/irl`
2. **Headers**: `Content-Type: application/json`
3. **Body**: Use the GET_BY_KEY request body from above
4. **Expected Response**: Status 200 with student data

#### Scenario 3: Update Student
1. **Request**: POST `{{baseUrl}}/api/iml`
2. **Headers**: `Content-Type: application/json`
3. **Body**: Use the UPDATE request body from above
4. **Expected Response**: Status 200 with success message

#### Scenario 4: Delete Student
1. **Request**: POST `{{baseUrl}}/api/iml`
2. **Headers**: `Content-Type: application/json`
3. **Body**: Use the REMOVE request body from above
4. **Expected Response**: Status 200 with success message

### Automated Testing Script
You can create a test suite in Talend API Tester that runs all operations in sequence:

1. Create Student → Verify Creation
2. Retrieve Student → Verify Data
3. Update Student → Verify Update
4. Delete Student → Verify Deletion

## Error Handling

The application handles various error scenarios:
- **Duplicate Roll Numbers**: Prevents creating students with existing roll numbers
- **Invalid Email**: Validates email format
- **Missing Fields**: Ensures all required fields are filled
- **Network Errors**: Shows appropriate error messages
- **Database Errors**: Displays JPDB error responses

## Response Codes

- **200**: Success
- **400**: Bad Request (duplicate key, invalid data)
- **401**: Unauthorized (invalid token)
- **404**: Not Found
- **500**: Internal Server Error

## Project Structure

```
jpdb-student-management/
│
├── index.html              # Main application interface
├── js/
│   ├── jpdb-commons.js     # JPDB API wrapper functions
│   └── app.js             # Application logic and event handlers
├── README.md              # Project documentation
└── talend-tests/          # Talend API test collections (optional)
```

## Benefits of JsonPowerDatabase

1. **Simplicity**: Easy to use REST API
2. **Performance**: High-speed operations
3. **Schema-free**: No need to define schema beforehand
4. **Multi-mode**: Supports various database operations
5. **Cost-effective**: Reduces development time

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open-source and available under the MIT License.

## Support

For issues related to:
- **JsonPowerDatabase**: Contact [Login2Xplore Support](https://login2explore.com/jpdb/)
- **This Project**: Create an issue on GitHub

---

**Note**: Make sure to replace the placeholder connection token with your actual JPDB token before running the application.