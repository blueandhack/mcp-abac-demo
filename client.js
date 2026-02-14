import http from 'http';

const payload = {
    "input": {
        "subject": { "user": "alice", "role": "dev" },
        "action": "delete_file",
        "resource": { "path": "/tmp/test.txt" }
    }
};

const data = JSON.stringify(payload);

const options = {
    hostname: 'localhost',
    port: 8181,
    path: '/v1/data/abac_demo/allow',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

const req = http.request(options, (res) => {
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => {
        console.log('Status code:', res.statusCode);
        const response = JSON.parse(body);
        console.log('OPA Response:', JSON.stringify(response, null, 2));

        if (response.result === true) {
            console.log("Decision: ALLOWED");
        } else {
            console.log("Decision: DENIED");
        }
    });
});

req.on('error', (error) => {
    console.error('Error:', error);
});

req.write(data);
req.end();
