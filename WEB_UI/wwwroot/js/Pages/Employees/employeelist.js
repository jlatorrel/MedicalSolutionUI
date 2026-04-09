function EmployeeList() {

    this.InitView = () => {
        this.ListEmployees();
    };

    this.GetEmployeeDetails = (employeeDto) => {
        console.log("Empleado seleccionado", employeeDto);

        $('#txtSecurityId').val(employeeDto.securityId);
        $('#txtName').val(employeeDto.name);
        $('#txtAlias').val(employeeDto.alias);
        $('#txtLastName').val(employeeDto.lastName);
        $('#txtDateOfBirth').val(employeeDto.dateOfBirth);
        $('#txtHiringDate').val(employeeDto.hiringDate);
        $('#txtStatus').val(employeeDto.status);

        sessionStorage["employeeId"] = employeeDto.id;
        sessionStorage["EmployeeData"] = employeeDto.securityId + " " + employeeDto.name + " " + employeeDto.lastName;
    };

    this.ListEmployees = () => {
        if (!API_TOKEN) {
            window.location.href = "/Login/AccessDenied";            
            return;
        }

        $.ajax({
            url: API_URL_BASE + "/api/RHConnector/GetAllEmployees",
            method: "GET",
            dataType: "json",
            contentType: "application/json;charset=utf-8",
            headers: {
                "Authorization": "Bearer " + API_TOKEN
            }
        }).done((response) => {
            if (response.result == "ok") {
                console.log("Esto fue lo que se recibió del API", response.data);
                gridOptions.api.setGridOption('rowData', response.data);
            } else {
                console.log("API no respondió", response);
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'El API no respondió: ' + response.message
                });
            }
        }).fail((error) => {
            console.error("Error del ajax", error);

            if (error.status === 401 || error.status === 403) {
                window.location.href = "/Login/AccessDenied";
                return;
            }

            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'HTTP ' + error.status + ': ' + (error.responseText || 'Problema al consultar empleados')
            });
        });
    };
}

$(document).ready(() => {
    let view = new EmployeeList();
    view.InitView();
});