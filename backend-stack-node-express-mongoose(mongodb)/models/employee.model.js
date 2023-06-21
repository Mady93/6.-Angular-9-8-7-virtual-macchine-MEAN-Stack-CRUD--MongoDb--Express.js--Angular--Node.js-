const mongoose = require('mongoose');
const Schema = mongoose.Schema;

 

// Define collection and schema
let EmployeeSchema = new Schema({
   name: {
      type: String,
      required: true,               
      trim: true,
      minlength: 2,
      validate: {
        validator: function (value) {
          return /^[a-zA-Z\^\s o \s$]*$/.test(value);
        },
        message: 'Invalid name',
      },                          
   },
   email: {
      type: String,
      required: true,               
      unique: true,
      trim: true,
      validate: {
        validator: function (value) {
          return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/.test(value);
        },
        message: 'Invalid email',
      },                              
   },
   designation: {
      type: String,
      required: true,               
      trim: true,
      minlength: 2,
      validate: {
        validator: function (value) {
          return /[a-zA-Z\s]+$/.test(value);
        },
        message: 'Invalid designation',
      },                          
   },
   phoneNumber: {
      /* Precedentemente, il campo "phoneNumber" era stato definito come "type: Number".
         Poiché, però, Mongoose - e, quindi: MongoDB - non consente di usare "$regex" (il LIKE dell'SQL)
         su campi numerici e giacché le poche soluzioni in giro, oltre che ineleganti, 
         non sono nemmeno funzionanti, allora il campo "phoneNUmber" è stato ridefinto OVUNQUE
         - cioè, nel "model" di: Angular, Node, MongoDB - come "type: String"!
      */
      type: String,
      required: true,               
      unique: true,
      trim: true,
      validate: {
        validator: function (value) {
          return /^(?:\+(?:39\/|\d{2})|00(?:39\/|\d{4}))\d{10,10}$/.test(value);
        },
        message: 'Invalid Phone Number',
      },                          
   },
   married: {
      type: Boolean,
      required: true
   },
   gender: {
      type: String,
      required: true,               
      trim: true,
      minlength: 4,
      maxlength: 6,
      validate: {
        validator: function (value) {
          return /[a-zA-Z\s]+$/.test(value);
        },
        message: 'Invalid gender',
      },                          
   }
}, {
   collection: 'employees'
})

 

// Remember, because it is IMPORTANT: in the following assignment, 'Employee' is a Mongoose Schema
// so all the SQL DMLs are managed by Mongoose methods. That's why we don't need a DB controller or a DAO
// in our API 
// See this link: https://mongoosejs.com/docs/queries.html

 

module.exports = mongoose.model('Employee', EmployeeSchema)
/*
The first argument is the "singular" name of the collection your model is for. 
Mongoose automatically looks for the plural, lowercased version of your model name. 
Thus, for the assignment above, the model 'Employee' is for the 'employees' collection in the database.
*/
