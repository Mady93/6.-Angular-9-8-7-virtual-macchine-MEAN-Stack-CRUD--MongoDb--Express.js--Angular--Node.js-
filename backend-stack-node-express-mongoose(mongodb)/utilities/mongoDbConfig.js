const config = require('./config');
const mongoose = require('mongoose');

mongoose.Promise = global.Promise;

let getDB = mongoose.connect(config.url, {
    useNewUrlParser: true,
    dbName: "Cluster3ML",
    useUnifiedTopology: true, // Because we will use Model.findOneAndUpdate() function for our HTTP PUT/DELETE operations,
    useFindAndModify: false, // we set to false to avoid using the deprecated findAndModify() function of Mongoose in the MongoDB driver.
}).then(() => {
    console.log("Successfully connected to the database");    
}).catch(err => {
    console.log('Could not connect to the database. Exiting now...', err);
    process.exit(1); // 1 can be useful for error handling and to differentiate between a normal program termination and an abnormal program termination
    //process.exit(); // By default 0. The program will still be terminated, but the exit code will be treated as a normal closure
});

let connectToMOngoDB = () => {
    return getDB;
}

module.exports = {
    connectToMOngoDB: connectToMOngoDB
}