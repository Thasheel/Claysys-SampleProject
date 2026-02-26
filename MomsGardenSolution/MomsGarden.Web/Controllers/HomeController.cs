using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MomsGarden.Web.Models;

namespace MomsGarden.Web.Controllers
{
    public class HomeController : Controller
    {
        private readonly HttpClient _httpClient;


        public HomeController(IHttpClientFactory factory)
        {
            _httpClient = factory.CreateClient();
            _httpClient.BaseAddress = new Uri("http://localhost:5134/api/");

        }


        public IActionResult Index()
        {
            
            

            return View();
        }


        public IActionResult Error()
        {
            return View();
        }


        [HttpPost]
        public async Task<IActionResult> Contact(ContactViewModel model)
        {
            try
            {
                using var client = new HttpClient();
                client.BaseAddress = new Uri("http://localhost:5134/api/");

                var contactData = new
                {
                    fullName = model.Name,
                    email = model.Email,
                    phoneNumber = model.Phone,
                    message = model.Message
                };

                var response = await client.PostAsJsonAsync("Contact", contactData);

                if (response.IsSuccessStatusCode)
                    TempData["Success"] = "Message sent successfully!";
                else
                    TempData["Error"] = "Something went wrong.";
            }
            catch
            {
                TempData["Error"] = "API is not running.";
            }

            return RedirectToAction("Index");
        }


        public IActionResult Checkout()
        {
            return View();
        }

        public IActionResult Profile()
        {
            return View();
        }

    }
}