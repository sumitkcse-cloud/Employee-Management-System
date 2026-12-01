
const express = require("express");
const router = express.Router();

const Employee = require("../models/EmployeeModel");

const { auth } = require("../middleware/authMiddleware");

// Protected Get Employee API
router.get("/", auth, async (req, res) => {
    try {
        // Get employee ID from decoded JWT
        const employee = await Employee.findById(req.user.id)
            .select("-password");

        if (!employee) {
            return res.status(404).json({
                message: "Employee Not Found"
            });
        }

        res.status(200).json({
            message: "Employee Details Fetched Successfully",
            employee
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to Fetch Employee Details",
            error: error.message
        });
    }
});

module.exports = router;
