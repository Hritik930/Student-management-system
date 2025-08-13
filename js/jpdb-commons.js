// JsonPowerDB Commons Library
// Replace with your actual Connection Token and Database details
const jpdbBaseURL = 'http://api.login2explore.com:5577';
const jpdbIRL = '/api/irl';
const jpdbIML = '/api/iml';
const connToken = 'YOUR_CONNECTION_TOKEN_HERE'; // Replace with your actual token
const dbName = 'SCHOOL-DB';
const relName = 'STUDENT-TABLE';

// Create JPDB Request
function createJPDBRequest(data, reqType) {
    const jpdbReq = JSON.stringify(data);
    return {
        data: jpdbReq,
        reqType: reqType
    };
}

// Execute JPDB Request
function executeCommand(reqObj, apiEndPoint) {
    return new Promise((resolve, reject) => {
        const url = jpdbBaseURL + apiEndPoint;
        const xhr = new XMLHttpRequest();
        
        xhr.open('POST', url, true);
        xhr.setRequestHeader('Content-Type', 'application/json');
        
        xhr.onreadystatechange = function() {
            if (this.readyState === 4) {
                if (this.status === 200) {
                    resolve(JSON.parse(this.responseText));
                } else {
                    reject(new Error(`HTTP ${this.status}: ${this.statusText}`));
                }
            }
        };
        
        xhr.send(reqObj.data);
    });
}

// Create PUT Request (Insert Data)
function createPUTRequest(connToken, jsonObj, dbName, relName) {
    const putRequest = {
        token: connToken,
        dbName: dbName,
        cmd: 'PUT',
        rel: relName,
        jsonStr: jsonObj
    };
    return createJPDBRequest(putRequest, 'iml');
}

// Create GET_BY_KEY Request (Retrieve Data by Primary Key)
function createGETByKeyRequest(connToken, dbName, relName, jsonObj) {
    const getRequest = {
        token: connToken,
        dbName: dbName,
        cmd: 'GET_BY_KEY',
        rel: relName,
        jsonStr: jsonObj
    };
    return createJPDBRequest(getRequest, 'irl');
}

// Create UPDATE Request (Update existing data)
function createUPDATERequest(connToken, jsonObj, dbName, relName) {
    const updateRequest = {
        token: connToken,
        dbName: dbName,
        cmd: 'UPDATE',
        rel: relName,
        jsonStr: jsonObj
    };
    return createJPDBRequest(updateRequest, 'iml');
}

// Create REMOVE Request (Delete data)
function createREMOVERequest(connToken, jsonObj, dbName, relName) {
    const removeRequest = {
        token: connToken,
        dbName: dbName,
        cmd: 'REMOVE',
        rel: relName,
        jsonStr: jsonObj
    };
    return createJPDBRequest(removeRequest, 'iml');
}

// Create GET_ALL Request (Get all records)
function createGET_ALLRequest(connToken, dbName, relName) {
    const getAllRequest = {
        token: connToken,
        dbName: dbName,
        cmd: 'GET_ALL',
        rel: relName
    };
    return createJPDBRequest(getAllRequest, 'irl');
}