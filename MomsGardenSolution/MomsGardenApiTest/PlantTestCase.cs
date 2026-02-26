    using System;
    using System.Collections.Generic;
    using System.Net;
    using System.Net.Http.Json;
    using System.Text;
    using Xunit.Abstractions;


    namespace MomsGardenApiTest
    {
        public class PlantTestCase
        {

            private readonly HttpClient _httpClient;
            private readonly ITestOutputHelper _output;


            public PlantTestCase(ITestOutputHelper output)
            {
                _output = output;

                _httpClient = new HttpClient
                {

                    BaseAddress = new Uri("http://localhost:5134")


                };


            }

        [Fact]
        public async Task DeletePlant_Should_DeleteSuccessfully()
        {
            int id = 26;


            var response = await _httpClient.DeleteAsync($"/api/Plants/{id}");

            var content = await response.Content.ReadAsStringAsync();

            _output.WriteLine($"Status Code: {response.StatusCode}");
            _output.WriteLine(content);

       
            Assert.True(
                response.StatusCode == HttpStatusCode.OK ||
                response.StatusCode == HttpStatusCode.NoContent
            );

            var getResponse = await _httpClient.GetAsync($"/api/Plants/{id}");
            Assert.Equal(HttpStatusCode.NotFound, getResponse.StatusCode);
        }




    }
    }
