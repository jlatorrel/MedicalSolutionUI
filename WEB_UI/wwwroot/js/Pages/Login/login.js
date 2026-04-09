function LoginView() {
    this.InitView = () => {

        this.Validate();

        $('#btnLogin').click(() => {
            this.Login();
        });
    };

    this.Validate = () => {
        let div = $('#validations');

        if (div.text() !== "") {
            Swal.fire({
                icon: 'error',
                text: div.text(),
                title: 'EEEHHHHH',
            });
        }
    };

    this.Login = () => {

        let user = {
            userName: $("#UserName").val(),
            password: $("#Password").val()
        };

        $.ajax({
            url: API_URL_BASE + "/api/Auth/Login",
            method: "POST",
            dataType: "json",
            contentType: "application/json;charset=utf-8",
            data: JSON.stringify(user)

        }).done((response) => {

            if (response.result == "ok") {
                console.log("Login success", response.data);

                console.log("Session Data:", response.data);
                console.log("Token received:", response.data.token);

                $.post("/Login/CreateSession", {
                    id: response.data.id,
                    userName: response.data.userName,
                    fullName: response.data.fullName,
                    email: response.data.email,
                    rol: response.data.rol,
                    token: response.data.token,
                    patientId: response.data.patientId
                }, () => {
                    console.log("Session Data:", response.data);
                    window.location = "/Home/UserHome";
                });

            }
            else {
                Swal.fire({
                    icon: 'error',
                    title: 'Login fallido',
                    text: response.message
                });
            }

        }).fail((error) => {

            console.error("Error del ajax", error);

            Swal.fire({
                icon: 'error',
                title: 'Error de servidor',
                text: 'No se pudo conectar al API'
            });

        });
    };
}

$(document).ready(() => {
    let view = new LoginView();
    view.InitView();
});