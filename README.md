☕ Café Aether
CS-1: Café Website Project
Café Aether is a fictional café website developed as a student web-development project. The project demonstrates the use of HTML, CSS, and JavaScript to create a responsive, interactive, accessible, and visually engaging multi-page website.
Note: Café Aether is a fictional concept created for academic demonstration. It is not a real café and does not process real orders or payments.

👥 Team Members
1. Aagam Jain — Team Leader
2. Dhairya Chawla
3. Sneha Yadav
4. Meenal
5. Soumil Batra 

📌 Project Objective
The objective of Café Aether is to design and develop a complete front-end café website that is easy to navigate and works across different screen sizes.

The project focuses on:
- Creating a multi-page website using semantic HTML.
- Designing a distinctive café-themed interface using CSS.
- Making the layout responsive for desktop and mobile devices.
- Adding interactive features using JavaScript.
- Dynamically displaying and filtering menu items.
- Validating a contact/enquiry form.
- Demonstrating browser-side data storage using localStorage.
- Including basic accessibility features.
🌐 Website Pages
1. Home — index.html
The home page introduces the Café Aether concept and provides navigation to the rest of the website. It contains a hero section, calls to action, café highlights, illustrated gallery content, and a responsive navigation bar.
2. Menu — menu.html
The menu page displays sample café products and allows visitors to filter them by category:
- All
- Coffee
- Iced
- Food
- Bakery
The menu itself is generated dynamically from JavaScript data rather than being manually repeated in the HTML.
3. Our Lore — about.html
The About page explains the fictional Café Aether concept and the idea behind its design. It also describes the website as a student project demonstrating multi-page navigation, responsive design, accessible interactions, menu filtering, and browser-based form storage.
4. Say Hi — contact.html
The contact page contains a demonstration enquiry form with fields for:
- Name
- Email
- Enquiry type
- Message
JavaScript validates the information before accepting the form.
✨ Main Features
Responsive Design
The website adapts to different screen sizes. On smaller screens, the desktop navigation changes into a mobile menu and multi-column layouts change to single-column layouts.
Dynamic Menu System
Menu information is stored in data.js. JavaScript in app.js reads this information and dynamically creates the menu cards.

Each menu item contains information such as:
- Name
- Category
- Price
- Emoji/visual identifier
- Description
Menu Filtering
Visitors can select a menu category and JavaScript immediately updates the displayed products without loading another page.
Form Validation
The contact form performs client-side validation. It checks that:
- The name contains at least 2 characters.
- The email follows a valid email-like format.
- An enquiry type has been selected.
- The message contains at least 10 characters.
Validation errors are displayed beside the appropriate form fields.
Browser Local Storage
After successful validation, enquiry information is stored in the browser using localStorage under:

aether_requests

This demonstrates client-side data persistence.

Important: The form does not send information to a server. There is no backend or database.
Accessibility Considerations
The project includes several accessibility-oriented features, including:
- Semantic HTML structure.
- Alternative text for illustrations.
- A “Skip to content” link.
- Visible keyboard focus styling.
- ARIA attributes for navigation and filter controls.
- aria-live/status areas for dynamic feedback.
- Support for reduced-motion preferences.
🛠️ Technologies Used
Technology	Purpose
HTML5	Website structure and page content
CSS3	Styling, layout, responsive design and animation
JavaScript	Interactivity, filtering, validation and local storage
Google Fonts	Typography
SVG	Café-themed illustrations
Git & GitHub	Version control and project hosting


No external JavaScript framework is required.
📂 Project Structure
cafe-aether/
│
├── index.html          # Home page
├── menu.html           # Dynamic café menu
├── about.html          # About / Our Lore page
├── contact.html        # Contact and enquiry form
├── style.css           # Complete website styling
├── app.js              # Interactivity and form logic
├── data.js             # Café menu data
├── .gitattributes      # Git text-file configuration
│
└── img/
    ├── hero.svg
    ├── latte.svg
    ├── matcha.svg
    └── croissant.svg
🚀 How to Run the Project
This is a front-end project, so no special installation is required.
1. Download or clone the project repository.
2. Make sure all HTML, CSS, JavaScript and img files remain in their correct folders.
3. Open index.html in a modern web browser.
For development, the folder can also be opened in Visual Studio Code and run using a local development server such as Live Server.
🧪 Suggested Testing
The website can be tested using the following checks:
Test	Expected Result
Open index.html	Home page loads correctly
Click navigation links	Correct pages open
Resize browser	Layout adapts to smaller screens
Open mobile navigation	Menu opens and closes
Select menu filters	Only matching items are displayed
Submit an empty form	Validation messages appear
Enter an invalid email	Email validation message appears
Enter valid form information	Form is accepted and saved locally
Refresh after submission	Website continues to function normally
Navigate using keyboard	Interactive controls can receive focus


⚠️ Project Limitations
Café Aether is a front-end academic prototype. Therefore:
- The café is fictional.
- Menu prices are illustrative.
- There is no user authentication.
- There is no backend server.
- There is no database.
- There is no payment gateway.
- No real orders are processed.
- Contact form submissions are not emailed or uploaded anywhere.
- Form data is stored only in the user's browser using localStorage.
These limitations are intentional because the project focuses on front-end web-development concepts.
🎨 Design Concept
The website uses a playful café-inspired visual identity with warm pastel colours, rounded components, illustrated café items, bold typography, card-based layouts and small interactive details.

The concept behind Café Aether is a calm, modern “third place” — somewhere between home and work where people could theoretically meet, study, relax and enjoy coffee.
📚 Concepts Demonstrated
Through this project, the team demonstrates practical understanding of:
- Multi-page website development
- HTML document structure
- CSS selectors and variables
- Flexbox and CSS Grid
- Responsive design and media queries
- CSS animation
- DOM manipulation
- JavaScript event listeners
- Arrays and objects
- Dynamic element creation
- Array filtering
- Form handling and validation
- Regular expressions
- Browser localStorage
- Accessibility attributes
- Git/GitHub version control
🔒 Privacy & Data
The contact form is for demonstration only. Users should not enter sensitive information.

Submitted demonstration data stays inside the current browser's local storage and is not transmitted to Café Aether or to a project server.
📄 Academic Purpose
This project was created for educational purposes to demonstrate front-end web-development skills.

Project: Café Aether
Type: Fictional Café Website Prototype
Year: 2026
Thank You
Thank you for reviewing our project.

Café Aether — “Brewed beyond ordinary.” ☕✨
