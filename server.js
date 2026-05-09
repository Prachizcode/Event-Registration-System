const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

let registrations = [];

app.post('/register', (req, res) => {
    const { name, email, event } = req.body;

    registrations.push({ name, email, event });

    res.send(`
        <h2>Registration Successful</h2>
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
        <p>Event: ${event}</p>
        <br>
        <a href="/">Register Another Participant</a>
    `);
});

app.get('/participants', (req, res) => {
    let data = registrations.map((user, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.event}</td>
        </tr>
    `).join('');

    res.send(`
        <h1>Registered Participants</h1>
        <table border="1" cellpadding="10">
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Event</th>
            </tr>
            ${data}
        </table>
        <br>
        <a href="/">Go Back</a>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
