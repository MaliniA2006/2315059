const axios = require("axios");

async function Log(stack, level, packageName, message) {
    const data = {
        stack,
        level,
        package: packageName,
        message
    };

    try {
        await axios.post(
            "http://4.224.186.213/evaluation-service/logs",
            data
        );
        console.log("Log sent");
    } catch (err) {
        console.log(err.message);
    }
}

module.exports = Log;