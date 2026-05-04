// Main JavaScript file for Ankush Seeds website
// Handles navigation, form submission, modals, and interactive features

document.addEventListener("DOMContentLoaded", () => {
  // Initialize all components
  initializeNavigation()
  initializeScrollEffects()
  initializeContactForm()
  initializeProductModals()
  initializeBackToTop()
  initializeNewsletterForm()
  initializeAnimations()
  initializeImageGallery()
  initializeTabSwitching()
})

// Navigation functionality
function initializeNavigation() {
  const hamburger = document.getElementById("hamburger")
  const nav = document.getElementById("nav")
  const header = document.getElementById("header")

  // Hamburger menu toggle
  if (hamburger && nav) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active")
      nav.classList.toggle("active")
    })

    // Close menu when clicking on nav links
    const navLinks = nav.querySelectorAll(".nav-link")
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active")
        nav.classList.remove("active")
      })
    })

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!hamburger.contains(e.target) && !nav.contains(e.target)) {
        hamburger.classList.remove("active")
        nav.classList.remove("active")
      }
    })
  }

  // Header scroll effect (passive for performance)
  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 100)
    }, { passive: true })
  }
}

// Scroll effects and animations
function initializeScrollEffects() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = (entry.target.dataset.staggerIndex || 0) * 80
        setTimeout(() => {
          entry.target.style.opacity = "1"
          entry.target.style.transform = "translateY(0)"
          entry.target.classList.add("animate-in")
        }, delay)
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  const animatedElements = document.querySelectorAll(
    ".feature-card, .product-card, .team-member, .value-card, .why-choose-card, .category-card, .bestseller-card, .story-card, .spec-item, .benefit-item",
  )

  // Group by parent so stagger resets per section
  const groups = new Map()
  animatedElements.forEach((el) => {
    const parent = el.parentElement
    if (!groups.has(parent)) groups.set(parent, [])
    groups.get(parent).push(el)
  })
  groups.forEach((children) => {
    children.forEach((el, i) => {
      el.dataset.staggerIndex = i
    })
  })

  animatedElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(28px)"
    el.style.transition = "opacity 0.55s cubic-bezier(0.25, 1, 0.5, 1), transform 0.55s cubic-bezier(0.25, 1, 0.5, 1)"
    observer.observe(el)
  })
}

function initializeNewsletterForm() {
  const newsletterForm = document.getElementById("newsletterForm")

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const formData = new FormData(newsletterForm)
      const data = Object.fromEntries(formData)

      // Basic validation
      if (!data.name || !data.email) {
        alert("કૃપા કરીને નામ અને ઈમેઈલ ભરો.")
        return
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(data.email)) {
        alert("કૃપા કરીને માન્ય ઈમેલ એડ્રેસ દાખલ કરો.")
        return
      }

      // Simulate subscription
      console.log("Newsletter subscription:", data)

      // Show success message
      const submitBtn = newsletterForm.querySelector('button[type="submit"]')
      const originalText = submitBtn.textContent
      submitBtn.textContent = "સબ્સ્ક્રાઇબ થઈ ગયું!"
      submitBtn.style.background = "#28a745"

      // Reset after 3 seconds
      setTimeout(() => {
        newsletterForm.reset()
        submitBtn.textContent = originalText
        submitBtn.style.background = ""
      }, 3000)
    })
  }
}

function initializeAnimations() {
  // Floating animation for seeds and agricultural elements
  const floatingElements = document.querySelectorAll(".animated-seed")
  floatingElements.forEach((element) => {
    element.style.animation = "float 6s ease-in-out infinite"
  })

  // Staggered animation for cards
  const cardSections = document.querySelectorAll(".why-choose-grid, .products-categories, .bestseller-grid")
  cardSections.forEach((section) => {
    const cards = section.querySelectorAll(".why-choose-card, .category-card, .bestseller-card")
    cards.forEach((card, index) => {
      card.style.animationDelay = `${index * 0.1}s`
    })
  })

  // Parallax effect for hero section (RAF-throttled)
  const heroBg = document.querySelector(".hero-bg")
  if (heroBg) {
    let ticking = false
    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          heroBg.style.transform = `translateY(${window.pageYOffset * 0.3}px)`
          ticking = false
        })
        ticking = true
      }
    }, { passive: true })
  }
}

function initializeImageGallery() {
  const thumbnails = document.querySelectorAll(".thumbnail")
  const mainImage = document.getElementById("mainProductImage")

  thumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener("click", () => {
      // Remove active class from all thumbnails
      thumbnails.forEach((thumb) => thumb.classList.remove("active"))

      // Add active class to clicked thumbnail
      thumbnail.classList.add("active")

      // Update main image
      if (mainImage) {
        mainImage.src = thumbnail.src.replace("height=100&width=100", "height=400&width=500")
      }
    })
  })
}

function initializeTabSwitching() {
  const tabButtons = document.querySelectorAll(".tab-button")
  const tabContents = document.querySelectorAll(".tab-content")

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetTab = button.textContent.toLowerCase()

      // Remove active class from all buttons and contents
      tabButtons.forEach((btn) => btn.classList.remove("active"))
      tabContents.forEach((content) => content.classList.remove("active"))

      // Add active class to clicked button
      button.classList.add("active")

      // Show corresponding content
      let targetContent = null
      if (targetTab.includes("વિશિષ્ટતાઓ")) {
        targetContent = document.getElementById("specifications")
      } else if (targetTab.includes("ખેતી")) {
        targetContent = document.getElementById("cultivation")
      } else if (targetTab.includes("ફાયદાઓ")) {
        targetContent = document.getElementById("benefits")
      } else if (targetTab.includes("રિવ્યુ")) {
        targetContent = document.getElementById("reviews")
      }

      if (targetContent) {
        targetContent.classList.add("active")
      }
    })
  })
}

// Contact form functionality
function initializeContactForm() {
  const contactForm = document.getElementById("contactForm")
  const formSuccess = document.getElementById("formSuccess")

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Get form data
      const formData = new FormData(contactForm)
      const data = Object.fromEntries(formData)

      // Basic validation
      if (!data.name || !data.email || !data.message) {
        alert("કૃપા કરીને બધા આવશ્યક ફીલ્ડ ભરો.")
        return
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(data.email)) {
        alert("કૃપા કરીને માન્ય ઈમેલ એડ્રેસ દાખલ કરો.")
        return
      }

      // Send form data to Formspree
      fetch(contactForm.action, {
        method: contactForm.method,
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
      }).then(response => {
        if (response.ok) {
          // Show success message
          contactForm.style.display = "none"
          formSuccess.style.display = "block"

          // Reset form after 3 seconds
          setTimeout(() => {
            contactForm.reset()
            contactForm.style.display = "block"
            formSuccess.style.display = "none"
          }, 3000)
        } else {
          response.json().then(data => {
            if (Object.hasOwn(data, 'errors')) {
              alert(data["errors"].map(error => error["message"]).join(", "))
            } else {
              alert("ક્ષમા કરશો, ફોર્મ સબમિટ કરવામાં સમસ્યા આવી છે.")
            }
          })
        }
      }).catch(error => {
        alert("ક્ષમા કરશો, ફોર્મ સબમિટ કરવામાં સમસ્યા આવી છે.")
      })
    })
  }
}

// Product modal functionality
function initializeProductModals() {
  const modal = document.getElementById("productModal")
  const modalContent = document.getElementById("modalContent")

  // Product details data
  const productDetails = {
    wheat: {
      title: "ઘઉં - અંકુશ સુવિદર",
      image: "assets/wheat-seeds.jpg",
      description: "અંકુશ સુવિદર એ ઉચ્ચ ગુણવત્તાની ઘઉંની જાત છે જે ગુજરાતની આબોહવા માટે ખાસ વિકસાવવામાં આવી છે.",
      specs: {
        "અંકુરણ દર": "95%",
        શુદ્ધતા: "98%",
        "બીજનું કદ": "મધ્યમ",
        "પાકવવાનો સમય": "120-130 દિવસ",
        ઉત્પાદકતા: "45-50 ક્વિન્ટલ/હેક્ટર",
      },
      tips: [
        "વાવણી: નવેમ્બર-ડિસેમ્બર",
        "બીજનું પ્રમાણ: 100-120 કિગ્રા/હેક્ટર",
        "પાણી: 4-5 પાણી આપવા",
        "ખાતર: NPK 120:60:40 કિગ્રા/હેક્ટર",
      ],
      packing: ["1 કિગ્રા", "5 કિગ્રા", "10 કિગ્રા", "25 કિગ્રા"],
    },
    cotton: {
      title: "કપાસ - અંકુશ પ્રીમિયમ",
      image: "assets/cotton-seeds.jpg",
      description: "અંકુશ પ્રીમિયમ કપાસ લાંબા તંતુ અને ઉચ્ચ ઉત્પાદકતા માટે જાણીતી છે.",
      specs: {
        "અંકુરણ દર": "90%",
        શુદ્ધતા: "96%",
        "તંતુની લંબાઈ": "28-30mm",
        "પાકવવાનો સમય": "180-200 દિવસ",
        ઉત્પાદકતા: "15-20 ક્વિન્ટલ/હેક્ટર",
      },
      tips: ["વાવણી: મે-જૂન", "બીજનું પ્રમાણ: 1.5-2 કિગ્રા/હેક્ટર", "અંતર: 90×30 સેમી", "પાણી: ટીપું સિંચાઈ શ્રેષ્ઠ"],
      packing: ["450 ગ્રામ", "1 કિગ્રા", "5 કિગ્રા"],
    },
    vegetable: {
      title: "ભાજીના બીજ - મિશ્રિત પેકેજ",
      image: "assets/vegetable-seeds.jpg",
      description: "ઘરેલું બગીચા માટે આદર્શ મિશ્રિત ભાજીના બીજનું પેકેજ.",
      specs: {
        "અંકુરણ દર": "85-95%",
        શુદ્ધતા: "95%",
        વિવિધતા: "10+ પ્રકાર",
        "પાકવવાનો સમય": "30-90 દિવસ",
        વિસ્તાર: "100-200 ચો.મી.",
      },
      tips: ["વાવણી: વર્ષભર (હવામાન પ્રમાણે)", "જમીન: સારી ડ્રેનેજ વાળી", "પાણી: નિયમિત પરંતુ ઓછું", "ખાતર: કોમ્પોસ્ટ શ્રેષ્ઠ"],
      packing: ["મિશ્રિત પેકેટ", "વ્યક્તિગત પેકેટ"],
    },
    corn: {
      title: "મકાઈ - અંકુશ ગોલ્ડ",
      image: "assets/corn-seeds.jpg",
      description: "મીઠા દાણા અને ઉચ્ચ પોષક તત્વો સાથે પ્રીમિયમ મકાઈની જાત.",
      specs: {
        "અંકુરણ દર": "92%",
        શુદ્ધતા: "97%",
        "દાણાનો પ્રકાર": "મીઠો",
        "પાકવવાનો સમય": "75-85 દિવસ",
        ઉત્પાદકતા: "60-70 ક્વિન્ટલ/હેક્ટર",
      },
      tips: ["વાવણી: જૂન-જુલાઈ", "બીજનું પ્રમાણ: 20-25 કિગ્રા/હેક્ટર", "અંતર: 60×20 સેમી", "પાણી: 8-10 પાણી આપવા"],
      packing: ["1 કિગ્રા", "5 કિગ્રા", "10 કિગ્રા"],
    },
    rice: {
      title: "ચોખા - અંકુશ બાસમતી",
      image: "assets/rice-seeds.jpg",
      description: "સુગંધિત બાસમતી ચોખાની ઉચ્ચ ગુણવત્તાની જાત.",
      specs: {
        "અંકુરણ દર": "88%",
        શુદ્ધતા: "96%",
        "દાણાની લંબાઈ": "6-7mm",
        "પાકવવાનો સમય": "120-130 દિવસ",
        ઉત્પાદકતા: "40-45 ક્વિન્ટલ/હેક્ટર",
      },
      tips: ["વાવણી: જૂન-જુલાઈ", "બીજનું પ્રમાણ: 25-30 કિગ્રા/હેક્ટર", "રોપણી: 25-30 દિવસની રોપા", "પાણી: સતત પાણી જરૂરી"],
      packing: ["5 કિગ્રા", "10 કિગ્રા", "25 કિગ્રા"],
    },
    mustard: {
      title: "સરસવ - અંકુશ તેજ",
      image: "assets/mustard-seeds.jpg",
      description: "ઉચ્ચ તેલ સામગ્રી સાથે સરસવની ઉત્તમ જાત.",
      specs: {
        "અંકુરણ દર": "90%",
        શુદ્ધતા: "98%",
        "તેલ સામગ્રી": "40-42%",
        "પાકવવાનો સમય": "90-100 દિવસ",
        ઉત્પાદકતા: "15-18 ક્વિન્ટલ/હેક્ટર",
      },
      tips: ["વાવણી: ઓક્ટોબર-નવેમ્બર", "બીજનું પ્રમાણ: 3-4 કિગ્રા/હેક્ટર", "અંતર: 30×10 સેમી", "પાણી: 2-3 પાણી આપવા"],
      packing: ["1 કિગ્રા", "5 કિગ્રા", "10 કિગ્રા"],
    },
  }

  // Global functions for modal
  window.openProductDetail = (productId) => {
    const product = productDetails[productId]
    if (!product || !modal || !modalContent) return

    modalContent.innerHTML = `
            <h2>${product.title}</h2>
            <img src="${product.image}" alt="${product.title}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px; margin: 20px 0;">
            
            <h3>વર્ણન</h3>
            <p>${product.description}</p>
            
            <h3>તકનીકી વિગતો</h3>
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                ${Object.entries(product.specs)
                  .map(
                    ([key, value]) => `
                    <tr style="border-bottom: 1px solid #eee;">
                        <td style="padding: 10px; font-weight: 500;">${key}</td>
                        <td style="padding: 10px;">${value}</td>
                    </tr>
                `,
                  )
                  .join("")}
            </table>
            
            <h3>વાવણીની સલાહ</h3>
            <ul style="margin: 20px 0; padding-left: 20px;">
                ${product.tips.map((tip) => `<li style="margin: 5px 0;">${tip}</li>`).join("")}
            </ul>
            
            <h3>પેકિંગ સાઇઝ</h3>
            <p>${product.packing.join(", ")}</p>
            
            <div style="margin-top: 30px; text-align: center;">
                <a href="assets/brochure.pdf" class="btn btn-outline" style="margin-right: 10px;" download>ડાઉનલોડ બ્રોશર</a>
                <a href="contact.html" class="btn btn-primary">સંપર્ક કરો</a>
            </div>
        `

    modal.style.display = "block"
    document.body.style.overflow = "hidden"
  }

  window.closeProductDetail = () => {
    if (modal) {
      modal.style.display = "none"
      document.body.style.overflow = "auto"
    }
  }

  // Close modal when clicking outside
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        window.closeProductDetail()
      }
    })
  }

  // Close modal with Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.style.display === "block") {
      window.closeProductDetail()
    }
  })
}

// Back to top functionality
function initializeBackToTop() {
  const backToTopBtn = document.getElementById("backToTop")

  if (backToTopBtn) {
    // Show/hide button based on scroll position
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add("visible")
      } else {
        backToTopBtn.classList.remove("visible")
      }
    })

    // Smooth scroll to top
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    })
  }
}

// Global functions for product detail page
window.changeMainImage = (thumbnail) => {
  const mainImage = document.getElementById("mainProductImage")
  if (mainImage) {
    mainImage.src = thumbnail.src.replace("height=100&width=100", "height=400&width=500")

    // Update active thumbnail
    document.querySelectorAll(".thumbnail").forEach((thumb) => thumb.classList.remove("active"))
    thumbnail.classList.add("active")
  }
}

window.showTab = (tabName) => {
  // Hide all tab contents
  document.querySelectorAll(".tab-content").forEach((content) => content.classList.remove("active"))
  document.querySelectorAll(".tab-button").forEach((button) => button.classList.remove("active"))

  // Show selected tab
  const targetContent = document.getElementById(tabName)
  if (targetContent) {
    targetContent.classList.add("active")
  }

  // Update active button
  event.target.classList.add("active")
}

// Utility function for smooth scrolling to elements
function scrollToElement(elementId) {
  const element = document.getElementById(elementId)
  if (element) {
    const headerHeight = document.getElementById("header").offsetHeight
    const elementPosition = element.offsetTop - headerHeight - 20

    window.scrollTo({
      top: elementPosition,
      behavior: "smooth",
    })
  }
}

// Add loading states for images
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll('img[loading="lazy"]')

  images.forEach((img) => {
    img.addEventListener("load", function () {
      this.style.opacity = "1"
    })

    img.addEventListener("error", function () {
      this.style.opacity = "0.5"
      console.log("Image failed to load:", this.src)
    })
  })
})

function initializeCounterAnimations() {
  const counters = document.querySelectorAll(".stat-item h3")

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counter = entry.target
        const target = Number.parseInt(counter.textContent.replace(/\D/g, ""))
        const suffix = counter.textContent.replace(/\d/g, "")

        let current = 0
        const increment = target / 50

        const updateCounter = () => {
          if (current < target) {
            current += increment
            counter.textContent = Math.ceil(current) + suffix
            requestAnimationFrame(updateCounter)
          } else {
            counter.textContent = target + suffix
          }
        }

        updateCounter()
        counterObserver.unobserve(counter)
      }
    })
  })

  counters.forEach((counter) => counterObserver.observe(counter))
}

// Initialize counter animations when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(initializeCounterAnimations, 1000)
})

// Console log for debugging
console.log("અંકુશ સીડ્સ વેબસાઇટ લોડ થઈ ગઈ છે! 🌱")
