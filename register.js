
const express = require("express");
const router = express.Router();

const Employee = require("../models/EmployeeModel");
const bcrypt = require("bcryptjs");

const { generateToken } = require("../middleware/authMiddleware");

// Register API
router.post("/", async (req, res) => {
    try {
        const { name, email, password, latitude, longitude } = req.body;

        // Check required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All required fields must be provided"
            });
        }

        // Check existing employee
        const existingEmployee = await Employee.findOne({
            email: email.toLowerCase()
        });

        if (existingEmployee) {
            return res.status(409).json({
                message: "Employee already registered"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create employee
        const employee = new Employee({
            name,
            email: email.toLowerCase(),
            password: hashedPassword
        });

        await employee.save();

        // Generate JWT token
        const token = generateToken(
            employee._id,
            latitude,
            longitude
        );

        res.status(201).json({
            message: "Registration Successful",
            token,
            employee: {
                id: employee._id,
                name: employee.name,
                email: employee.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Registration Failed",
            error: error.message
        });
    }
});

module.exports = router;
