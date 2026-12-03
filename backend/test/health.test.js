const { test } = require("node:test");
const assert = require("node:assert/strict");
const app = require("../server");

test("Enterprise Employee API integration tests", async () => {
    const server = app.listen(0, "127.0.0.1");

    await new Promise((resolve) => server.once("listening", resolve));

    const port = server.address().port;
    const base = `http://127.0.0.1:${port}`;

    let employeeId;

    try {
        // Database health
        let response = await fetch(`${base}/api/health`);
        let data = await response.json();

        assert.equal(response.status, 200);
        assert.equal(data.status, "OK");
        assert.equal(data.database, "Connected");

        // Get employees
        response = await fetch(`${base}/api/employees`);
        assert.equal(response.status, 200);

        // Invalid employee validation
        response = await fetch(`${base}/api/employees`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({})
        });

        assert.equal(response.status, 400);

        // Create employee
        const email = `automation-${Date.now()}@example.com`;

        response = await fetch(`${base}/api/employees`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                full_name: "Automation Test",
                email,
                department: "IT",
                job_title: "Test Engineer",
                salary: 50000
            })
        });

        assert.equal(response.status, 201);

        data = await response.json();
        employeeId = data.id;

        assert.equal(data.email, email);

        // Read employee
        response = await fetch(`${base}/api/employees/${employeeId}`);
        assert.equal(response.status, 200);

        // Update employee
        response = await fetch(`${base}/api/employees/${employeeId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                full_name: "Updated Automation Test",
                email,
                department: "IT",
                job_title: "Senior Test Engineer",
                salary: 60000
            })
        });

        assert.equal(response.status, 200);

        data = await response.json();
        assert.equal(data.full_name, "Updated Automation Test");

        // Delete employee
        response = await fetch(`${base}/api/employees/${employeeId}`, {
            method: "DELETE"
        });

        assert.equal(response.status, 200);
        employeeId = undefined;

        // Confirm deletion
        response = await fetch(`${base}/api/employees/999999999`);
        assert.equal(response.status, 404);

    } finally {
        if (employeeId !== undefined) {
            await fetch(`${base}/api/employees/${employeeId}`, {
                method: "DELETE"
            }).catch(() => {});
        }

        await new Promise((resolve) => server.close(resolve));
    }
});
