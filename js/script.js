document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-links a, .hero .btn, .logo').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }

            // Close mobile menu after clicking a link
            if (window.innerWidth <= 992) {
                const navLinks = document.querySelector('.nav-links');
                navLinks.classList.remove('active');
            }
        });
    });

    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Skill filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to the clicked button
            button.classList.add('active');

            const filter = button.dataset.filter; // Get the filter category

            skillCards.forEach(card => {
                const category = card.dataset.category;
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // Project Modal functionality
    const projectModal = document.getElementById('projectModal');
    const closeButton = document.querySelector('.modal .close-button');
    const projectCards = document.querySelectorAll('.project-card');

    // Define your project data here
    const projectsData = {
        1: {
            title: "HawkEcom",
            image: "assets/images/project1-thumbnail.jpg", // Detailed image for modal
            description: "Developed a comprehensive, data-driven automation framework using Selenium and Java (TestNG) for an e-commerce platform. This project includes robust test cases for user registration, product search, cart management, and secure checkout processes. Implemented Page Object Model (POM) for maintainability and integrated with a CI/CD pipeline for automated execution on every commit. Achieved a 70% reduction in manual regression testing time.",
            technologies: ["Selenium", "Java", "TestNG", "Maven", "ExtentReports"],
            githubRepo: "https://github.com/Aditya-2804/HawkEcom"
        },
        2: {
            title: "StoreFrontAPI",
            image: "assets/images/project2-thumbnail.png",
            description: "Designed and implemented an API testing framework. The framework supports data-driven testing, validates various API endpoints (GET, POST, PUT, DELETE), and performs comprehensive data validation against expected schemas. Integrated with Postman for initial endpoint exploration and used Docker for environment consistency. Enhanced API reliability and stability through automated validation.",
            technologies: ["Java", "Rest Assured", "Extent Report", "JSON Schema", "Jackson", "Postman"],
            
            githubRepo: "https://github.com/Aditya-2804/RestAssuredTestF"
        },
        3: {
            title: "Hawk",
            image: "assets/images/project3-thumbnail.jpg",
            description: "Hawk is an end-to-end automated testing framework designed to validate the functionality, performance, and user experience of the OrangeHRM Live web application. The framework is built using a robust and scalable architecture that promotes code reusability, maintainability, and efficiency.",
            technologies: ["Java", "Selenium", "TestNG", "Cucumber", "GitHub Action", "Maven"],
            
            githubRepo: "https://github.com/Aditya-2804/HawkFrameWork"
        }
        // Add more projects here following the same structure
    };

    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.dataset.projectId;
            const project = projectsData[projectId];

            if (project) {
                document.getElementById('modal-project-title').textContent = project.title;
                document.getElementById('modal-project-image').src = project.image;
                document.getElementById('modal-project-description').textContent = project.description;
                
                const techContainer = document.getElementById('modal-project-technologies');
                techContainer.innerHTML = ''; // Clear previous tags
                project.technologies.forEach(tech => {
                    const span = document.createElement('span');
                    span.textContent = tech;
                    techContainer.appendChild(span);
                });

                
                document.getElementById('modal-github-link').href = project.githubRepo;

                projectModal.style.display = 'flex'; // Show modal
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
            }
        });
    });

    closeButton.addEventListener('click', () => {
        projectModal.style.display = 'none'; // Hide modal
        document.body.style.overflow = 'auto'; // Restore background scrolling
    });

    // Close modal if clicking outside content
    window.addEventListener('click', (event) => {
        if (event.target === projectModal) {
            projectModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Scroll to Top Button
    const scrollToTopBtn = document.getElementById("scrollToTopBtn");

    // Show/hide the button based on scroll position
    window.onscroll = function() {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            scrollToTopBtn.style.display = "block";
        } else {
            scrollToTopBtn.style.display = "none";
        }
    };

    // When the user clicks on the button, scroll to the top of the document
    scrollToTopBtn.addEventListener("click", () => {
        document.body.scrollTop = 0; // For Safari
        document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
    });
});