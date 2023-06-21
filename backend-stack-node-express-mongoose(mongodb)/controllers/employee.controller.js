

/*
    name: String
    email: String
    designation: String
    phoneNumber: String
    married: Boolean
    gender: String 
*/



const Employee = require('../models/employee.model.js');


function isEmpty(object) {
    for (var obj in object) {
        if (object.hasOwnProperty(obj)) {
            return false;
        }
    }
    return JSON.stringify(object) === JSON.stringify({});
}


/*exports.create = (req, res) => {
    if (isEmpty(req.body)) {
        return res.status(400).send({
            message: 'Employee content cannot be empty'
        });
    }

    const newEmployee = new Employee({
        name: req.body.name || 'No Employee name',
        email: req.body.email,
        designation: req.body.designation,
        married: req.body.married,
        gender: req.body.gender
    });

    newEmployee.save()
        .then(() => {
            res.status(201).send({ message: 'Employee created successfully' });
        })
        .catch(error => {
            console.error(error);
            res.status(500).send({ message: 'An error occurred during creation' });
        });
};*/





exports.create = (req, res) => {
    if (isEmpty(req.body)) {
        return res.status(400).send({
            message: 'Employee content cannot be empty'
        });
    }

    let emp = Employee(req.body);

    emp.validate().then(ret => {

        const newEmployee = new Employee({
            name: emp.name || 'No Employee name',
            email: emp.email || 'No Employee email',
            designation: emp.designation || 'No Employee designation',
            phoneNumber: emp.phoneNumber || 'No Employee phone number',
            married: emp.married || false,
            gender: emp.gender || 'No Employee gender'
        });


        newEmployee.save()
            .then(() => {
                res.status(201).send({ message: 'Employee created successfully' });
            })
            .catch(error => {
                console.error(error);
                res.status(500).send({ message: 'An error occurred during creation' });
            });

    }, err => {

        let ret = {}

        for (field of Object.keys(err.errors)) {
            ret[field] = err.errors[field].message;
        }

        return res.status(500).json(ret);
    });


};



exports.findAll = (req, res) => {
    Employee.find()
        .then(employee => {
            res.send(employee);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Something went wrong while retrieving Employee.'
            });
        });
};


exports.findOne = (req, res) => {
    Employee.findById(req.params._id)
        .then(employee => {
            res.send(employee);
        })
        .catch(err => {
            if (err.kind === 'ObjectId') {
                return res.status(404).send({
                    message: 'Not found Employee by id ' + req.params._id
                });
            }
            return res.status(500).send({
                message: 'Something went wrong retrieving Employee by id ' + req.params._id
            });
        });
};


/* exports.update = (req, res) => {
    if (isEmpty(req.body)) {
        return res.status(400).send({
            message: 'Employee content cannot be empty'
        });
    }

    Employee.findByIdAndUpdate(req.params._id, {
        name: req.body.name || 'No Employee name',
        email: req.body.email,
        designation: req.body.designation,
        married: req.body.married,
        gender: req.body.gender
    }, { new: true }) //Returns the updated document (new pair)
        .then(() => {
            res.send({ message: 'Employee updated successfully' });
        })
        .catch(err => {
            if (err.kind === 'ObjectId') {
                return res.status(404).send({
                    message: 'Not found Employee by id ' + req.params._id
                });
            }
            return res.status(500).send({
                message: 'Something went wrong updating Employee by id ' + req.params._id
            });
        });
}; */


exports.update = (req, res) => {

    Employee.findByIdAndUpdate(req.params._id, {
        name: req.body.name || 'No Employee name',
        email: req.body.email || 'No Employee email',
        designation: req.body.designation || 'No Employee designation',
        phoneNumber: req.body.phoneNumber || 'No Employee phone number',
        married: req.body.married || false,
        gender: req.body.gender || 'No Employee gender'
    }, { new: true, runValidators: true }) //Returns the updated document (new pair)
        .then(() => {
            res.send({ message: 'Employee updated successfully' });
        })
        .catch(err => {
            if (err.kind === 'ObjectId') {
                return res.status(404).send({
                    message: 'Not found Employee by id ' + req.params._id
                });
            }
            return res.status(500).send({
                message: 'Something went wrong updating Employee by id ' + req.params._id
            });
        });
};


exports.delete = (req, res) => {

    Employee.findByIdAndDelete(req.params._id)
        .then(() => {
            res.status(200).send({ message: 'Employee deleted successfully' });
        })
        .catch(err => {
            console.error(err);
            res.status(500).send({ message: 'Error during Employee deletion' });
        });
};
