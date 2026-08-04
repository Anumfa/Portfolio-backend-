const Skill = require('../models/Skill');

const initialSkills = {
    coding: [
        { name: "HTML5 & CSS3", percentage: 92 },
        { name: "JavaScript", percentage: 88 },
        { name: "TypeScript", percentage: 75 },
        { name: "React.js", percentage: 85 },
        { name: "Bootstrap", percentage: 88 },
        { name: "MERN Stack", percentage: 82 },
        { name: "Node.js", percentage: 82 },
        { name: "Express.js", percentage: 80 },
        { name: "PHP", percentage: 78 },
        { name: "ASP.NET", percentage: 70 }
    ],
    professional: [
        { name: "MongoDB", percentage: 80 },
        { name: "MySQL", percentage: 82 },
        { name: "SQL", percentage: 78 },
        { name: "REST APIs", percentage: 85 },
        { name: "Web Design", percentage: 90 },
        { name: "Web Development", percentage: 92 },
        { name: "UI/UX Design", percentage: 80 },
        { name: "Responsive Web Design", percentage: 90 }
    ],
    languages: [
        { name: "Git & GitHub", percentage: 85 },
        { name: "Problem Solving", percentage: 88 },
        { name: "Debugging", percentage: 82 },
        { name: "Teamwork & Collaboration", percentage: 90 },
        { name: "Communication", percentage: 85 },
        { name: "Freelancing", percentage: 75 }
    ]
};

exports.getSkills = async (req, res) => {
    try {
        const skills = await Skill.find();
        if (skills && skills.length > 0) {
            const categorized = {
                coding: skills.filter(s => s.category === 'coding'),
                professional: skills.filter(s => s.category === 'professional'),
                languages: skills.filter(s => s.category === 'languages')
            };
            return res.json(categorized);
        }
        return res.json(initialSkills);
    } catch (error) {
        return res.json(initialSkills);
    }
};
