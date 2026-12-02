
const form = document.getElementById("employeeForm");
const list = document.getElementById("employeeList");
const message = document.getElementById("message");

let employees = [];

async function loadEmployees() {
    try {
        const response = await fetch("/api/employees");
        if (!response.ok) throw new Error("Could not load employees");

        employees = await response.json();
        renderEmployees();
    } catch (error) {
        message.textContent = error.message;
    }
}

function renderEmployees() {
    const search = document.getElementById("search").value.toLowerCase();

    const filtered = employees.filter(employee =>
        [employee.full_name, employee.email, employee.department]
        .some(value => value.toLowerCase().includes(search))
    );

    list.replaceChildren();

    filtered.forEach(employee => {
        const tr = document.createElement("tr");

        const values = [
            employee.id,
            employee.full_name,
            employee.email,
            employee.department,
            employee.job_title,
            Number(employee.salary).toFixed(2)
        ];

        values.forEach(value => {
            const td = document.createElement("td");
            td.textContent = value;
            tr.appendChild(td);
        });

        const actions = document.createElement("td");

        const edit = document.createElement("button");
        edit.textContent = "Edit";
        edit.className = "action-btn";
        edit.onclick = () => editEmployee(employee);

        const remove = document.createElement("button");
        remove.textContent = "Delete";
        remove.className = "action-btn delete-btn";
        remove.onclick = () => deleteEmployee(employee.id);

        actions.append(edit, remove);
        tr.appendChild(actions);
        list.appendChild(tr);
    });
}

form.addEventListener("submit", async event => {
    event.preventDefault();

    const id = document.getElementById("employeeId").value;

    const data = {
        full_name: document.getElementById("full_name").value,
        email: document.getElementById("email").value,
        department: document.getElementById("department").value,
        job_title: document.getElementById("job_title").value,
        salary: document.getElementById("salary").value
    };

    try {
        const response = await fetch(
            id ? `/api/employees/${id}` : "/api/employees",
            {
                method: id ? "PUT" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            }
        );

        const result = await response.json();

        if (!response.ok) throw new Error(result.error);

        message.textContent = id
            ? "Employee updated successfully"
            : "Employee added successfully";

        form.reset();
        document.getElementById("employeeId").value = "";
        document.getElementById("formTitle").textContent = "Add New Employee";
        document.getElementById("submitBtn").textContent = "Add Employee";
        document.getElementById("cancelBtn").hidden = true;

        await loadEmployees();
    } catch (error) {
        message.textContent = error.message;
    }
});

function editEmployee(employee) {
    document.getElementById("employeeId").value = employee.id;
    document.getElementById("full_name").value = employee.full_name;
    document.getElementById("email").value = employee.email;
    document.getElementById("department").value = employee.department;
    document.getElementById("job_title").value = employee.job_title;
    document.getElementById("salary").value = employee.salary;

    document.getElementById("formTitle").textContent = "Update Employee";
    document.getElementById("submitBtn").textContent = "Update Employee";
    document.getElementById("cancelBtn").hidden = false;
}

async function deleteEmployee(id) {
    if (!confirm("Are you sure you want to delete this employee?")) return;

    try {
        const response = await fetch(`/api/employees/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) throw new Error(result.error);

        message.textContent = result.message;
        await loadEmployees();
    } catch (error) {
        message.textContent = error.message;
    }
}

document.getElementById("cancelBtn").addEventListener("click", () => {
    form.reset();
    document.getElementById("employeeId").value = "";
    document.getElementById("formTitle").textContent = "Add New Employee";
    document.getElementById("submitBtn").textContent = "Add Employee";
    document.getElementById("cancelBtn").hidden = true;
});

document.getElementById("search").addEventListener("input", renderEmployees);

loadEmployees();
