using System;
using System.Net;
using System.Net.Http;
using System.Net.Http.Json;
using System.Text.Json;
using System.Threading.Tasks;
using Xunit;
using Xunit.Abstractions;

namespace MomsGardenApiTest
{
    public class ValidationTest
    {
        private readonly HttpClient _client;
        private readonly ITestOutputHelper _output;

        public ValidationTest(ITestOutputHelper output)
        {
            _output = output;

            _client = new HttpClient
            {
                BaseAddress = new Uri("http://localhost:5134") 
            };
        }

    
        [Fact]
        public async Task Login_WithValidCredentials_ReturnsOkAndToken()
        {
            var loginRequest = new
            {
                email = "rohith@gmail.com",
                password = "Ro@123456"
            };

            var response = await _client.PostAsJsonAsync("/api/Auth/login", loginRequest);

            string content = await response.Content.ReadAsStringAsync();

            _output.WriteLine("===== VALID LOGIN TEST =====");
            _output.WriteLine($"Status Code: {(int)response.StatusCode}");
            _output.WriteLine("Response Body:");
            _output.WriteLine(content);

            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
            Assert.False(string.IsNullOrEmpty(content));

                
        }
    }
       
    }