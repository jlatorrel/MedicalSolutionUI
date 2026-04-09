function PatientList() {

    this.InitView = () => {
        this.ListPatients();

        $('#btnVerCitas').click(() => {
            var view = new PatientList();
            view.ShowAppointments();
        });
    };

    this.GetPatientDetails = (patientDto) => {
        console.log("Paciente seleccionado", patientDto);
        $('#txtSocialSecId').val(patientDto.socialSecurityId);
        $('#txtName').val(patientDto.name);
        $('#txtLastName').val(patientDto.lastName);

        sessionStorage["patientId"] = patientDto.id;
        sessionStorage["PatientData"] = patientDto.socialSecurityId + " " + patientDto.name + " " + patientDto.lastName;
    };

    this.ListPatients = () => {
        if (!API_TOKEN) {
            window.location.href = "/Login/AccessDenied";
            return;
        }

        $.ajax({
            url: API_URL_BASE + "/api/Patients/GetAllPatients",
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
                console.log("API no respondió", response.data);
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'El APi no respondióz ' + response.message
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

    this.ShowAppointments = () => {
        window.location = "/Appointments/AppointmentList";
    };
}

$(document).ready(() => {
    let view = new PatientList();
    view.InitView();
});