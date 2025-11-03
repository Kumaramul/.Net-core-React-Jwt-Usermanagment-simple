using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

using user_mangement_backend.Data;
using user_mangement_backend.Services;

namespace user_mangement_backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UserController : ControllerBase
    {


        private readonly AppDbContext _dbContext;
        private readonly IAuthService _authService;
        private readonly IConfiguration _configuration;
        private readonly ILogger<UserController> _logger;

        public UserController(AppDbContext dbContext, IAuthService authService, IConfiguration configuration, ILogger<UserController> logger)
        {
            _dbContext = dbContext;
            _authService = authService;
            _configuration = configuration;
            _logger = logger;
        }


        


        [HttpPost("register")]
        public IActionResult Register([FromBody] RegsiterRequest request)
        {
            var email = request.email;
            var password = request.password;
            var fn = request.firstName;
            var ln = request.lastName;

            if (string.IsNullOrEmpty(email) || string.IsNullOrEmpty(password))
                return BadRequest(new { error = "email and password must not be empty" });

            // Check if user already exists
            if (_dbContext.Users.Any(u => u.email == email))
                return BadRequest(new { error = "Email already registered" });

            // Hash the password
            var passwordHash = _authService.HashPassword(password);

            var user = new User
            {
                FirstName = fn,
                LastName = ln,
                email = email,
                password = passwordHash
            };

            _dbContext.Users.Add(user);
            _dbContext.SaveChanges();

            return Ok(new { message = "User registered successfully" });
        }


        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest request)
        {
            var email = request.email;
            var password = request.password;
            _logger.LogInformation("userid {}", email);

            if (string.IsNullOrEmpty(email) || string.IsNullOrEmpty(password))
                return BadRequest(new { error = "Email and password must not be empty" });
      

            var user = _authService.ValidateUser(email, password);
            if (user == null)
                return Unauthorized(new { error = "Invalid email or password" });

            var token = _authService.getJwtToken(email);

            return Ok(new { message = "Login successful", token });
            
        }

        [Authorize]
        [HttpGet("secure")]
        public IActionResult Secure()
        {
            return Ok("This is a secured");
        }
    }

        public class LoginRequest
        {
            public string email { get; set; }
            public string password { get; set; }
        }

        public class RegsiterRequest
        {
            public string firstName { get; set; }
            public string lastName { get; set; }

            public string email { get; set; }
            public string password { get; set; }


        }

    }
