using Microsoft.AspNetCore.Mvc;

namespace WEB_UI.Controllers
{
    public class LoginController : Controller
    {
        public IActionResult Login() => View();
        public IActionResult Registro() => View();
        public IActionResult RecuperarContrasena() => View();
        public IActionResult ResetPassword() => View();
        public IActionResult AccessDenied() => View();


        [HttpPost]
        public IActionResult CreateSession(int id, string userName, string fullName, string email, string rol, string token, int? patientId)
        {
            HttpContext.Session.SetInt32("UserId", id);
            HttpContext.Session.SetString("UserName", userName);
            HttpContext.Session.SetString("FullName", fullName);
            HttpContext.Session.SetString("Email", email);
            HttpContext.Session.SetString("Rol", rol);
            HttpContext.Session.SetString("Token", token);

            if (patientId.HasValue)
            {
                HttpContext.Session.SetInt32("PatientId", patientId.Value);
            }
            else
            {
                HttpContext.Session.Remove("PatientId");
            }

            return Ok();
        }

        public IActionResult Logout()
        {
            HttpContext.Session.Clear();
            return RedirectToAction("Login", "Login");
        }
    }
}