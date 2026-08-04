const Project = require('../models/Project');

const initialProjects = [
    {
        _id: "1",
        title: "CareerGlow",
        description: "CareerGlow is a MERN stack job portal where job seekers upload resumes and find jobs, employers and companies post jobs, and admins manage users, companies, and listings with approve, pending, decline, and delete features using MongoDB.",
        image: "images/career_glow.png",
        liveUrl: "https://career-glow-fronted.vercel.app/",
        githubUrl: "https://github.com/Anumfa/CareerGlow-Fronted"
    },
    {
        _id: "2",
        title: "Brew UI",
        description: "Brew UI is a modern, responsive coffee shop frontend website featuring a clean UI, smooth navigation, interactive sections, and a premium user experience. Built to showcase modern frontend design without backend functionality.",
        image: "images/brew_ui.png",
        liveUrl: "https://brew-ui-pi.vercel.app/",
        githubUrl: "https://github.com/Anumfa/brew-ui"
    },
    {
        _id: "3",
        title: "Portfolio",
        description: "A modern frontend portfolio website featuring responsive design, project showcase, skills section, experience timeline, and contact page. Built to present professional work with a clean UI, smooth interactions, and an optimized user experience across all devices.",
        image: "images/portfolio_anum.png",
        liveUrl: "https://a-portfolio-fontend.vercel.app/",
        githubUrl: "https://github.com/Anumfa/APortfolioFontend"
    },
    {
        _id: "4",
        title: "Eco-Vibe",
        description: "A modern and responsive e-commerce website featuring product listings, shopping cart, checkout, and a debit card payment interface. The project includes a secure admin panel with sign-in and sign-up functionality, order management, and user access control using static data. Built with a clean UI and responsive design to demonstrate core e-commerce features and dashboard functionality.",
        image: "images/eco-vibe.png",
        liveUrl: "https://e-commerce-frontend-alpha-ashen.vercel.app/",
        githubUrl: "https://github.com/Anumfa/E-commerce-frontend"
    }
];

exports.getProjects = async (req, res) => {
    try {
        const projects = await Project.find().sort({ order: 1 });
        if (projects && projects.length > 0) {
            return res.json(projects);
        }
        return res.json(initialProjects);
    } catch (error) {
        return res.json(initialProjects);
    }
};
