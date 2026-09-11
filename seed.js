const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Project = require('./models/Project');
const Skill = require('./models/Skill');
const Education = require('./models/Education');

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/anum_portfolio');
        console.log('Connected to MongoDB for seeding...');

        await Project.deleteMany({});
        await Skill.deleteMany({});
        await Education.deleteMany({});

        // Seed Projects
        await Project.insertMany([
            {
                title: "CareerGlow",
                description: "CareerGlow is a MERN stack job portal where job seekers upload resumes and find jobs, employers and companies post jobs, and admins manage users, companies, and listings with approve, pending, decline, and delete features using MongoDB.",
                image: "images/career_glow.png",
                liveUrl: "https://career-glow-fronted.vercel.app/",
                githubUrl: "https://github.com/Anumfa/CareerGlow-Fronted",
                order: 1
            },
            {
                title: "Brew UI",
                description: "Brew UI is a modern, responsive coffee shop frontend website featuring a clean UI, smooth navigation, interactive sections, and a premium user experience. Built to showcase modern frontend design without backend functionality.",
                image: "images/brew_ui.png",
                liveUrl: "https://brew-ui-pi.vercel.app/",
                githubUrl: "https://github.com/Anumfa/brew-ui",
                order: 2
            },
            {
                title: "Portfolio",
                description: "A modern frontend portfolio website featuring responsive design, project showcase, skills section, experience timeline, and contact page. Built to present professional work with a clean UI, smooth interactions, and an optimized user experience across all devices.",
                image: "images/portfolio_anum.png",
                liveUrl: "https://a-portfolio-fontend.vercel.app/",
                githubUrl: "https://github.com/Anumfa/APortfolioFontend",
                order: 3
            },
            {
                title: "Eco-Vibe",
                description: "A modern and responsive e-commerce website featuring product listings, shopping cart, checkout, and a debit card payment interface. The project includes a secure admin panel with sign-in and sign-up functionality, order management, and user access control using static data. Built with a clean UI and responsive design to demonstrate core e-commerce features and dashboard functionality.",
                image: "images/eco-vibe.png",
                liveUrl: "https://e-commerce-frontend-alpha-ashen.vercel.app/",
                githubUrl: "https://github.com/Anumfa/E-commerce-frontend",
                order: 4
            },
            {
                title: "School System",
                description: "A full-stack MERN school management system designed to streamline school operations with dedicated Admin, Teacher, and Student portals. The system includes student admissions, user management, academic administration, and role-based access for an organized and efficient school experience.",
                image: "images/school-system.svg",
                liveUrl: "https://school-system-frontend-beta.vercel.app/",
                githubUrl: "https://github.com/Anumfa/SchoolSystem-frontend",
                order: 5
            },
            {
                title: "Daily Qawat-e-Qaum",
                description: "A full-stack MERN newspaper platform featuring Urdu and English news content with translation support. The website includes an admin panel for managing news and content, providing a clean, responsive, and user-friendly experience for readers to browse the latest news and updates.",
                image: "images/newspaper.png",
                liveUrl: "https://newspaper-frontend-taupe.vercel.app/",
                githubUrl: "https://github.com/Anumfa/Newspaper-frontend-",
                order: 6
            }
        ]);

        // Seed Skills
        const skillsToSeed = [
            // Coding
            { name: "HTML5 & CSS3", percentage: 92, category: 'coding' },
            { name: "JavaScript", percentage: 88, category: 'coding' },
            { name: "TypeScript", percentage: 75, category: 'coding' },
            { name: "React.js", percentage: 85, category: 'coding' },
            { name: "Bootstrap", percentage: 88, category: 'coding' },
            { name: "MERN Stack", percentage: 82, category: 'coding' },
            { name: "Node.js", percentage: 82, category: 'coding' },
            { name: "Express.js", percentage: 80, category: 'coding' },
            { name: "PHP", percentage: 78, category: 'coding' },
            { name: "ASP.NET", percentage: 70, category: 'coding' },
            // Professional
            { name: "MongoDB", percentage: 80, category: 'professional' },
            { name: "MySQL", percentage: 82, category: 'professional' },
            { name: "SQL", percentage: 78, category: 'professional' },
            { name: "REST APIs", percentage: 85, category: 'professional' },
            { name: "Web Design", percentage: 90, category: 'professional' },
            { name: "Web Development", percentage: 92, category: 'professional' },
            { name: "UI/UX Design", percentage: 80, category: 'professional' },
            { name: "Responsive Web Design", percentage: 90, category: 'professional' },
            // Languages/Tools
            { name: "Git & GitHub", percentage: 85, category: 'languages' },
            { name: "Problem Solving", percentage: 88, category: 'languages' },
            { name: "Debugging", percentage: 82, category: 'languages' },
            { name: "Teamwork & Collaboration", percentage: 90, category: 'languages' },
            { name: "Communication", percentage: 85, category: 'languages' },
            { name: "Freelancing", percentage: 75, category: 'languages' }
        ];
        await Skill.insertMany(skillsToSeed);

        // Seed Education
        const educationToSeed = [
            {
                year: "Present",
                title: "3-Year Diploma in Software Engineering",
                subtitle: "Aptech, Karachi, Pakistan",
                description: "Pursuing a comprehensive 3-Year Diploma in Software Engineering at Aptech, covering full-stack web development, software design principles, databases, and modern programming technologies including MERN Stack, PHP, and SQL.",
                type: "education"
            },
            {
                year: "Result Awaited",
                title: "Associate Degree in Science, Part II",
                subtitle: "Nawabshah Board",
                description: "Completed Associate Degree in Science Part II with focus on science and technology subjects. Result awaited from Nawabshah Board.",
                type: "education"
            },
            {
                year: "Completed",
                title: "Associate Degree in Science, Part I",
                subtitle: "Nawabshah Board",
                description: "Successfully completed Associate Degree in Science Part I from Nawabshah Board, building a strong foundation in science and analytical skills.",
                type: "education"
            },
            {
                year: "Completed",
                title: "Intermediate",
                subtitle: "Nawabshah Board",
                description: "Completed Intermediate level education from Nawabshah Board with strong academic performance, developing foundational knowledge in core subjects.",
                type: "education"
            },
            {
                year: "Completed",
                title: "Matriculation",
                subtitle: "Hyderabad Board",
                description: "Completed Matriculation from Hyderabad Board, achieving strong academic results and building essential foundational knowledge.",
                type: "education"
            },
            {
                year: "June 2026 – July 2026 (1 Month)",
                title: "Web Development Intern — Enischyo",
                subtitle: "Full Stack Development Internship",
                description: "Developed responsive and user-friendly web applications using modern web technologies. Worked on both frontend and backend development tasks across the project lifecycle. Built and integrated REST APIs and managed database operations. Implemented user authentication and CRUD functionality. Collaborated with the development team using Git and GitHub for version control. Fixed bugs, improved application performance, and wrote clean, maintainable code.",
                type: "experience",
                certificateImage: "images/internship.jpeg",
                verifyLink: "https://interns.enischyo.com/verify/EI-2026-9303"
            },
            {
                year: "November 2024",
                title: "TechWiz 5 - Competition Certificate",
                subtitle: "Aptech Institute",
                description: "Participated in the global TechWiz 5 competition, gaining exposure to programming, problem-solving, and web development challenges.",
                type: "certification",
                certificateImage: "images/techwiz.jpeg"
            },
            {
                year: "22 September 2023",
                title: "Graphic Designing",
                subtitle: "NS Training (SMC-Private Limited)",
                description: "Completed a Graphic Designing course, gaining hands-on experience in Adobe Photoshop, Illustrator, logo design, branding, and social media graphics. Developed creative and practical design skills through real-world projects.",
                type: "certification",
                certificateImage: "images/graphic.jpeg"
            },
            {
                year: "22 September 2023",
                title: "Freelancing",
                subtitle: "NS Training (SMC-Private Limited)",
                description: "Completed a Freelancing course focused on building a successful freelance career, including profile creation, client communication, proposal writing, project bidding, and online earning strategies through freelance platforms.",
                type: "certification",
                certificateImage: "images/freelancing.jpeg"
            }
        ];
        await Education.insertMany(educationToSeed);

        console.log('Data seeded successfully!');
        process.exit();
    } catch (error) {
        console.error('Seeding error:', error.message);
        process.exit(1);
    }
};

seedData();
