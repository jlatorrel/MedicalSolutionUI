using Microsoft.AspNetCore.Mvc;

namespace WEB_UI.Controllers
{
    public class EmployeesController : Controller
    {
        public IActionResult EmployeeList()
        {
            return View();
        }
    }
}
