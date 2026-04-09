function CreateAppointment() {
    this.InitView = () => {
        $('#btnCreate').click(() => {
            let view = new CreateAppointment();
            view.SubmitCreateAppointment();
        });

        this.PopulateSpecialties();
    };

    this.PopulateSpecialties = () => {
        $.ajax({
            url: API_URL_BASE + "/api/RHConnector/GetAllSpecialties",
            method: "GET",
            dataType: "json",
            contentType: "application/json;charset=utf-8",
            headers: {
                "Authorization": "Bearer " + API_TOKEN
            }
        }).done((response) => {
            let select = $('#ddSpeciality');
            select.find('option').remove();

            for (let row in response) {
                select.append('<option value="' + response[row] + '">' + response[row] + '</option>');
            }

        }).fail((error) => {
            console.error("Error del ajax", error);
            Swal.fire({
                icon: 'error',
                title: 'Error al cargar especialidades',
                text: 'Hubo un error, contacte al administrador'
            });
        });
    };

    this.SubmitCreateAppointment = () => {
        let patientId = sessionStorage["patientId"];

        if (!patientId) {
            Swal.fire({
                icon: 'error',
                title: 'Paciente no seleccionado',
                text: 'Debe seleccionar un paciente antes de crear una cita'
            });
            return;
        }

        let cita = {
            title: $('#txtTitle').val(),
            appointmentDate: $('#txtDate').val(),
            speciality: $('#ddSpeciality').find(':selected').val(),
            patientId: patientId
        };

        $.ajax({
            url: API_URL_BASE + "/api/Appointment/CrearCita",
            method: "POST",
            dataType: "json",
            contentType: "application/json;charset=utf-8",
            data: JSON.stringify(cita),
            headers: {
                "Authorization": "Bearer " + API_TOKEN,
                "Accept": "application/json"
            }
        }).done((response) => {
            if (response.result == "ok") {
                Swal.fire({
                    icon: 'success',
                    title: '¡Éxito!',
                    text: response.data,
                    timer: 2000
                }).then(() => {
                    let view = new CreateAppointment();
                    view.CommunicatePatient();

                    window.location = '/Appointments/AppointmentList';
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: response.message
                });
            }

        }).fail((error) => {
            console.error("Error del ajax", error);
            Swal.fire({
                icon: 'error',
                title: 'Error al crear cita',
                text: 'Hubo un error, contacte al administrador'
            });
        });
    };

    this.CommunicatePatient = () => {
        $.ajax({
            url: API_URL_BASE + "/api/Communications/EnviarCorreo?emailAddress=",
            method: "GET",
            dataType: "json",
            contentType: "application/json;charset=utf-8",
            headers: {
                "Authorization": "Bearer " + API_TOKEN
            }
        }).done((response) => {
            console.log("Respuesta de comunicación", response);
        }).fail((error) => {
            console.error("Error del ajax", error);
            Swal.fire({
                icon: 'error',
                title: 'Error al comunicar al paciente',
                text: 'Hubo un error, contacte al administrador'
            });
        });
    };
}

$(document).ready(() => {
    let view = new CreateAppointment();
    view.InitView();
});