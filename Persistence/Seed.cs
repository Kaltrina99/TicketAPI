
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Domain;

namespace Persistence
{
    public class Seed
    {
        public static async Task SeedData(ticketContext context)
        {
            if(!context.Companies.Any())
            {
                var companies= new List<Company>
                {
                    new Company
                    {
                        Name="Default",
                        Description="",
                        IsActive=true,
                        CreatedDate=DateTime.Today,
                        UpdatedDate=DateTime.Today,
                    }
                };
                context.Companies.AddRange(companies);
                await context.SaveChangesAsync();

            }
        }
    }
}