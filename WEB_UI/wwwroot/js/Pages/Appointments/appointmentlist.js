function AppointmentList() {

    this.InitView = () => {
        this.LoadContextInformation();
        this.GetAppointments();

        $('#btnCreate').click(() => {
            let view = new AppointmentList();
            view.RedirectCreateAppointment();
        });
    };

    this.ConfigureViewByRole = () => {
        let rol = (sessionStorage["Rol"] || "").trim().toLowerCase();

        if (rol === "patient") {
            $('#btnCreate').hide();
        }
    };

    this.GetAppointments = () => {
        let rol = (sessionStorage["Rol"] || "").trim().toLowerCase();
        let patientId = sessionStorage["patientId"];

        if (!patientId) {
            if (rol === "patient") {
                Swal.fire({
                    icon: 'error',
                    title: 'Paciente no asociado',
                    text: 'El usuario actual no tiene un paciente asociado.'
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Paciente no seleccionado',
                    text: 'Debe seleccionar un paciente para ver sus citas.'
                });
            }
            return;
        }

        $.ajax({
            url: API_URL_BASE + "/api/Appointment/GetAppointmentByPatientId?patientId=" + patientId,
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
                console.log("API no respondió correctamente", response);

                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: response.message || 'No fue posible consultar las citas.'
                });
            }
        }).fail((error) => {
            console.error("Error del ajax", error);

            let message = 'Hubo un error al consultar las citas.';

            if (error.responseJSON && error.responseJSON.message) {
                message = error.responseJSON.message;
            }

            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: message
            });
        });
    };

    this.LoadContextInformation = () => {
        let rol = (sessionStorage["Rol"] || "").trim().toLowerCase();

        if (rol === "patient") {
            $('#txtPacientData').val("Mis citas");
        } else {
            $('#txtPacientData').val(sessionStorage["PatientData"]);
        }
    };

    this.RedirectCreateAppointment = () => {
        window.location = "/Appointments/CreateAppointment";
    };
}

$(document).ready(() => {
    let view = new AppointmentList();
    view.InitView();
});