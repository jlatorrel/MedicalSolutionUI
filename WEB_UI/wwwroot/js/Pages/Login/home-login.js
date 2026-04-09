function HomeLoginView() {
    this.InitView = () => {
        $("#btnLogin").click(() => {
            this.Login();
        });
    };

    this.Login = () => {
        let user = {
            userName: $("#UserName").val(),
            password: $("#Password").val()
        };

        if (!user.userName || !user.password) {
            Swal.fire({
                icon: "warning",
                title: "Campos requeridos",
                text: "Debe ingresar usuario y contraseña"
            });
            return;
        }

        $.ajax({
            url: API_URL_BASE + "/api/Auth/Login", // cambia esto si usas otra URL
            method: "POST",
            dataType: "json",
            contentType: "application/json;charset=utf-8",
            data: JSON.stringify(user)
        }).done((response) => {
            if (response.result === "ok") {
                console.log("Login success", response.data);

                $.post("/Login/CreateSession", {
                    id: response.data.id,
                    userName: response.data.userName,
                    fullName: response.data.fullName,
                    email: response.data.email,
                    rol: response.data.rol,
                    token: response.data.token || ""
                }).done(() => {
                    window.location.href = "/Home/UserHome";
                }).fail(() => {
                    Swal.fire({
                        icon: "error",
                        title: "Error",
                        text: "No se pudo crear la sesión"
                    });
                });
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Login fallido",
                    text: response.message || "Credenciales inválidas"
                });
            }
        }).fail((xhr) => {
            console.error(xhr);

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "No se pudo conectar con el servidor"
            });
        });
    };
}

$(document).ready(() => {
    let view = new HomeLoginView();
    view.InitView();
});