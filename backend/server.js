
const express = require("express");
const path = require("path");
require("dotenv").config();

const pool = require("./db");

const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

// Health check
app.get("/api/health", async (req, res) => {
    try {
        await pool.query("SELECT 1");

        res.json({
            status: "OK",
            application: "Enterprise Employee App",
            database: "Connected"
        });
    } catch (error) {
        res.status(500).json({
            status: "ERROR",
            message: "Database unavailable"
        });
    }
});

// Get all employees
app.get("/api/employees", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM employees ORDER BY id DESC"
        );

        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: "Unable to fetch employees" });
    }
});

// Get one employee
app.get("/api/employees/:id", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM employees WHERE id = $1",
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Employee not found" });
        }

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: "Unable to fetch employee" });
    }
});

// Create employee
app.post("/api/employees", async (req, res) => {
    const { full_name, email, department, job_title, salary } = req.body;

    if (
        !full_name?.trim() ||
        !email?.trim() ||
        !department?.trim() ||
        !job_title?.trim() ||
        salary === undefined ||
        !Number.isFinite(Number(salary)) ||
        Number(salary) < 0
    ) {
        return res.status(400).json({
            error: "Please provide valid employee details"
        });
    }

    try {
        const result = await pool.query(
            `INSERT INTO employees
            (full_name, email, department, job_title, salary)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *`,
            [
                full_name.trim(),
                email.trim(),
                department.trim(),
                job_title.trim(),
                Number(salary)
            ]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({ error: "Email already exists" });
        }

        res.status(500).json({ error: "Unable to create employee" });
    }
});

// Update employee
app.put("/api/employees/:id", async (req, res) => {
    const { full_name, email, department, job_title, salary } = req.body;

    if (
        !full_name?.trim() ||
        !email?.trim() ||
        !department?.trim() ||
        !job_title?.trim() ||
        salary === undefined ||
        !Number.isFinite(Number(salary)) ||
        Number(salary) < 0
    ) {
        return res.status(400).json({ error: "Invalid employee details" });
    }

    try {
        const result = await pool.query(
            `UPDATE employees
             SET full_name=$1, email=$2, department=$3,
                 job_title=$4, salary=$5
             WHERE id=$6
             RETURNING *`,
            [
                full_name.trim(),
                email.trim(),
                department.trim(),
                job_title.trim(),
                Number(salary),
                req.params.id
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Employee not found" });
        }

        res.json(result.rows[0]);
    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({ error: "Email already exists" });
        }

        res.status(500).json({ error: "Unable to update employee" });
    }
});

// Delete employee
app.delete("/api/employees/:id", async (req, res) => {
    try {
        const result = await pool.query(
            "DELETE FROM employees WHERE id=$1 RETURNING id",
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Employee not found" });
        }

        res.json({ message: "Employee deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Unable to delete employee" });
    }
});

module.exports = app;

if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    app.listen(PORT, "127.0.0.1", () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}
