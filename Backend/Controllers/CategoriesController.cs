using Backend.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Backend.Data;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Produces("application/json")]
    public class CategoriesController : ControllerBase
    {
        private readonly DataContext _dataContext;

        public CategoriesController(DataContext dataContext)
        {
            _dataContext = dataContext;
        }

        //GET api/Categories
        ///<summary>
        /// Retrieves all categories.
        ///</summary>
        /// <response code="200">Returns the list of categories</response>
        /// <response code="404">If the category resources are not found</response>
        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<IEnumerable<Category>>> GetCategories()
        {
            if (_dataContext.Categories == null)
            {
                return NotFound();
            }
            return await _dataContext.Categories.ToListAsync();
        }

        //GET api/Categories/{id}
        ///<summary>
        /// Retrieves a specific category.
        ///</summary>
        /// <response code="200">Returns the specific category</response>
        /// <response code="404">If the category resource is not found</response>
        [HttpGet("{id:int}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<Category>> GetCategory(int id)
        {
            if (_dataContext.Categories == null)
            {
                return NotFound();
            }
            var category = await _dataContext.Categories.FindAsync(id);
            if (category is null)
            {
                return NotFound($"Category with ID {id} not found.");
            }
            return category;
        }

        //POST api/Categories
        ///<summary>
        /// Creates a new category.
        ///</summary>
        ///<remarks>
        /// Sample request:
        ///
        ///     {
        ///         "CategoryName": "Annual Check"
        ///     }
        ///</remarks>
        ///<response code="201"> Returns the newly created category</response>
        ///<response code="400"> If the category is null or already exists</response>
        [HttpPost]
        [ProducesResponseType(StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<Category>> AddCategory(Category category)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            var catExists = await _dataContext.Categories.AnyAsync(c =>
            c.CategoryName == category.CategoryName);

            if (catExists)
            {
                return BadRequest("This category already exists in the database.");
            }
            category.CategoryName = category.CategoryName.Trim();

            _dataContext.Categories.Add(category);
            await _dataContext.SaveChangesAsync();
            return CreatedAtAction(nameof(GetCategory), new { id = category.Id }, category);
        }

        //PUT api/Categories/{id}
        ///<summary>
        /// Updates a specific category.
        ///</summary>
        /// <remarks>
        /// Sample request:
        ///
        ///     {
        ///         "id": 1,
        ///         "CategoryName": "Updated Annual Check"
        ///     }
        ///</remarks>
        ///<response code="204">Category updated successfully</response>
        ///<response code="400">Invalid request: mismatched id or invalid values</response>
        ///<response code="404">If the category resource is not found</response>
        [HttpPut("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<IActionResult> UpdateCategory(int id, Category category)
        {
            if (id != category.Id)
            {
                return BadRequest("Mismatched category Id.");
            }

            var catExists = await _dataContext.Categories.AnyAsync(c => c.CategoryName == category.CategoryName && c.Id != id);
            if (catExists)
                return BadRequest("This category already exists.");

            category.CategoryName = category.CategoryName.Trim();

            _dataContext.Update(category);
            try
            {
                await _dataContext.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!CategoryExists(id))
                {
                    return NotFound($"Category with ID {id} not found.");
                }
                else { throw; }
            }

            return NoContent();
        }
        private bool CategoryExists(int id)
        {
            return (_dataContext.Categories?.Any(category => category.Id == id)).GetValueOrDefault();
        }

        //DELETE api/Categories/{id}
        ///<summary>
        /// Deletes a specific ctegory.
        ///</summary>
        /// <response code="204">Category deleted successfully</response>
        /// <response code="404">If the category resource is not found</response>
        [HttpDelete("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> DeleteCategory(int id)
        {
            if (_dataContext.Categories == null)
            {
                return NotFound();
            }
            if (await _dataContext.Appointments.AnyAsync(a => a.CategoryId == id))
            {
                return BadRequest("Cannot delete a category with scheduled appointments.");
            }
            var category = await _dataContext.Categories.FindAsync(id);
            if (category is null)
            {
                return NotFound($"Category with ID {id} not found");
            }
            _dataContext.Categories.Remove(category);
            await _dataContext.SaveChangesAsync();
            return NoContent();
        }
    }
}