// Mobile menu toggle
document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuButton = document.getElementById("mobile-menu-button")
  const mobileMenu = document.getElementById("mobile-menu")

  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden")
    })
  }

  // Close mobile menu when clicking outside
  document.addEventListener("click", (event) => {
    if (
      mobileMenu &&
      !mobileMenu.classList.contains("hidden") &&
      !mobileMenuButton.contains(event.target) &&
      !mobileMenu.contains(event.target)
    ) {
      mobileMenu.classList.add("hidden")
    }
  })

  // Handle active navigation state
  const navLinks = document.querySelectorAll("header nav a")
  const sections = document.querySelectorAll("section")

  // Set active link based on URL hash or default to home
  const setActiveNavLink = () => {
    const hash = window.location.hash || "#"

    navLinks.forEach((link) => {
      if (link.getAttribute("href") === hash) {
        link.classList.add("active")
        link.setAttribute("aria-current", "page")
      } else {
        link.classList.remove("active")
        link.removeAttribute("aria-current")
      }
    })
  }

  // Initial call
  setActiveNavLink()

  // Update on hash change
  window.addEventListener("hashchange", setActiveNavLink)

  // Update active state on scroll
  window.addEventListener("scroll", () => {
    let current = ""

    sections.forEach((section) => {
      const sectionTop = section.offsetTop
      const sectionHeight = section.clientHeight

      if (pageYOffset >= sectionTop - 200) {
        current = "#" + section.getAttribute("id")
      }
    })

    navLinks.forEach((link) => {
      link.classList.remove("active")
      link.removeAttribute("aria-current")

      if (link.getAttribute("href") === current) {
        link.classList.add("active")
        link.setAttribute("aria-current", "page")
      }
    })
  })
})
  const header = document.querySelector('header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 5) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
  const backToTopButton = document.getElementById("back-to-top")

  if (backToTopButton) {
    // Show/hide back to top button based on scroll position
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        backToTopButton.classList.add("visible")
      } else {
        backToTopButton.classList.remove("visible")
      }
    })

    // Smooth scroll to top when button is clicked
    backToTopButton.addEventListener("click", (e) => {
      e.preventDefault()
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    })
  }
  // Scroll Reveal Animation
  function setupScrollReveal() {
    // Select all elements to animate
    const revealElements = document.querySelectorAll(
      "h1, h3, h4, h2, li, blockquote, p, label, input",
    )

    // Add reveal class to all elements we want to animate
    revealElements.forEach((element) => {
      if (!element.classList.contains("reveal")) {
        element.classList.add("reveal")
      }
      if (element.classList.contains("p_copy")) {
        element.classList.remove("reveal")
      }
    })

    // Function to check if element is in viewport
    function checkReveal() {
      const triggerBottom = window.innerHeight * 0.85

      // Reveal regular elements
      document.querySelectorAll(".reveal").forEach((element) => {
        const elementTop = element.getBoundingClientRect().top

        if (elementTop < triggerBottom) {
          element.classList.add("active")
        }
      })
    }

    // Check elements on load
    checkReveal()

    // Check elements on scroll
    window.addEventListener("scroll", checkReveal)
  }

  // Initialize scroll reveal animations
  setupScrollReveal()

 

  

