
const express = require("express");
const router = express.Router();

const Employee = require("../models/EmployeeModel");
const bcrypt = require("bcryptjs");

const { generateToken } = require("../middleware/authMiddleware");

// Login API
router.post("/", async (req, res) => {
    try {
        const { email, password, latitude, longitude } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        // Find employee by email
        const employee = await Employee.findOne({
            email: email.toLowerCase()
        });

        if (!employee) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            employee.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Generate JWT token
        const token = generateToken(
            employee._id,
            latitude,
            longitude
        );

        res.status(200).json({
            message: "Login Successful",
            token,
            employee: {
                id: employee._id,
                name: employee.name,
                email: employee.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Login Failed",
            error: error.message
        });
    }
});

module.exports = router;
