// Initialize project
var express = require('express');
var app = express();

// Enable CORS
var cors = require('cors');
app.use(cors({ optionsSuccessStatus: 200 }));

// Serve static files
app.use(express.static('public'));

// Homepage
app.get("/", function (req, res) {
    res.sendFile(__dirname + '/views/index.html');
});

// Hello API
app.get("/api/hello", function (req, res) {
    res.json({ greeting: 'hello API' });
});

// Current date and time
app.get("/api", function (req, res) {
    var date = new Date();

    res.json({
        unix: date.getTime(),
        utc: date.toUTCString()
    });
});

// Timestamp Microservice
app.get("/api/:date", function (req, res) {
    var dateInput = req.params.date;
    var date;

    if (/^-?\d+$/.test(dateInput)) {
        date = new Date(Number(dateInput));
    } else {
        date = new Date(dateInput);
    }

    if (isNaN(date.getTime())) {
        return res.json({
            error: "Invalid Date"
        });
    }

    res.json({
        unix: date.getTime(),
        utc: date.toUTCString()
    });
});

// Start server
var listener = app.listen(process.env.PORT || 3000, function () {
    console.log('Your app is listening on port ' + listener.address().port);
});