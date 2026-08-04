const Education = require('../models/Education');

const initialEducation = {
    education: [
        {
            year: "Present",
            title: "3-Year Diploma in Software Engineering",
            subtitle: "Aptech, Karachi, Pakistan",
            description: "Pursuing a comprehensive 3-Year Diploma in Software Engineering at Aptech, covering full-stack web development, software design principles, databases, and modern programming technologies including MERN Stack, PHP, and SQL."
        },
        {
            year: "Result Awaited",
            title: "Associate Degree in Science, Part II",
            subtitle: "Nawabshah Board",
            description: "Completed Associate Degree in Science Part II with focus on science and technology subjects. Result awaited from Nawabshah Board."
        },
        {
            year: "Completed",
            title: "Associate Degree in Science, Part I",
            subtitle: "Nawabshah Board",
            description: "Successfully completed Associate Degree in Science Part I from Nawabshah Board, building a strong foundation in science and analytical skills."
        },
        {
            year: "Completed",
            title: "Intermediate",
            subtitle: "Nawabshah Board",
            description: "Completed Intermediate level education from Nawabshah Board with strong academic performance, developing foundational knowledge in core subjects."
        },
        {
            year: "Completed",
            title: "Matriculation",
            subtitle: "Hyderabad Board",
            description: "Completed Matriculation from Hyderabad Board, achieving strong academic results and building essential foundational knowledge."
        }
    ],
    experience: [
        {
            year: "June 2026 – July 2026 (1 Month)",
            title: "Web Development Intern — Enischyo",
            subtitle: "Full Stack Development Internship",
            description: "Developed responsive and user-friendly web applications using modern web technologies. Worked on both frontend and backend development tasks across the project lifecycle. Built and integrated REST APIs and managed database operations. Implemented user authentication and CRUD functionality. Collaborated with the development team using Git and GitHub for version control. Fixed bugs, improved application performance, and wrote clean, maintainable code.",
            certificateImage: "images/internship.jpeg",
            verifyLink: "https://interns.enischyo.com/verify/EI-2026-9303"
        }
    ],
    certifications: [
        {
            year: "November 2024",
            title: "TechWiz 5 - Competition Certificate",
            subtitle: "Aptech Institute",
            description: "Participated in the global TechWiz 5 competition, gaining exposure to programming, problem-solving, and web development challenges.",
            certificateImage: "images/techwiz.jpeg"
        },
        {
            year: "22 September 2023",
            title: "Graphic Designing",
            subtitle: "NS Training (SMC-Private Limited)",
            description: "Completed a Graphic Designing course, gaining hands-on experience in Adobe Photoshop, Illustrator, logo design, branding, and social media graphics. Developed creative and practical design skills through real-world projects.",
            certificateImage: "images/graphic.jpeg"
        },
        {
            year: "22 September 2023",
            title: "Freelancing",
            subtitle: "NS Training (SMC-Private Limited)",
            description: "Completed a Freelancing course focused on building a successful freelance career, including profile creation, client communication, proposal writing, project bidding, and online earning strategies through freelance platforms.",
            certificateImage: "images/freelancing.jpeg"
        }
    ]
};

exports.getEducation = async (req, res) => {
    try {
        const items = await Education.find();
        if (items && items.length > 0) {
            const grouped = {
                education: items.filter(i => i.type === 'education'),
                experience: items.filter(i => i.type === 'experience'),
                certifications: items.filter(i => i.type === 'certification')
            };
            return res.json(grouped);
        }
        return res.json(initialEducation);
    } catch (error) {
        return res.json(initialEducation);
    }
};
