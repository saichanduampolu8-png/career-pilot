SUPPORTED_LANGUAGES = [
    "English",
    "Telugu",
    "Hindi",
    "Tamil",
    "Kannada",
    "Malayalam",
    "Bengali",
    "Marathi",
]

COURSE_CATEGORIES = [
    "Programming",
    "Artificial Intelligence",
    "Web Development",
    "Data Science",
    "Other Technologies",
]


def _default_platforms(topic: str):
    return [
        {
            "platform": "freeCodeCamp",
            "course_name": f"{topic} Full Curriculum",
            "duration": "12–25 Hours",
            "language": "English",
            "level": "Beginner to Intermediate",
            "is_free": True,
            "url": "https://www.freecodecamp.org/learn",
        },
        {
            "platform": "NPTEL / SWAYAM",
            "course_name": f"Foundations of {topic}",
            "duration": "8–12 Weeks",
            "language": "English",
            "level": "Intermediate",
            "is_free": True,
            "url": "https://onlinecourses.nptel.ac.in/",
        },
        {
            "platform": "Coursera",
            "course_name": f"{topic} Specialization",
            "duration": "4–8 Weeks",
            "language": "English",
            "level": "Beginner to Advanced",
            "is_free": False,
            "url": "https://www.coursera.org/",
        },
    ]


def _default_syllabus(title: str):
    return [
        {"level": "Beginner", "topics": [f"Introduction to {title}", "Environment Setup & Core Syntax", "Basic Building Blocks"]},
        {"level": "Intermediate", "topics": [f"Core {title} Patterns", "Error Handling & Debugging", "Working with Real Data"]},
        {"level": "Advanced", "topics": [f"{title} Architecture & Optimization", "Capstone Mini Project", "Interview Preparation"]},
    ]


def _course(cid, title, category, level, duration, desc, channels, mini_project):
    return {
        "id": cid,
        "title": title,
        "category": category,
        "level": level,
        "duration": duration,
        "description": desc,
        "objectives": [
            f"Understand {title} fundamentals from scratch",
            f"Build practical exercises and mini projects in {title}",
            "Prepare for campus placements and technical interviews",
        ],
        "syllabus": _default_syllabus(title),
        "youtube_channels": channels,
        "platforms": _default_platforms(title),
        "notes": [
            {
                "id": f"{cid}-note-1",
                "title": f"{title} Core Concepts & Syntax",
                "language": "English",
                "summary": f"Quick revision guide for {title} fundamentals.",
                "content": f"Focus on clean structure, small testable steps, and real-world examples when practicing {title}.",
                "interview_q": f"What is the most important real-world use case of {title}?",
            }
        ],
        "assignments": [
            {
                "id": f"{cid}-mcq-1",
                "type": "mcq",
                "title": f"{title} Fundamentals Check",
                "question": f"Which habit helps you master {title} without burnout?",
                "options": [
                    "Consistent daily practice with small exercises",
                    "Memorizing syntax without writing code",
                    "Skipping fundamentals",
                    "Watching videos without taking notes",
                ],
                "correct_index": 0,
                "hint": "Think about the Study Without Stress philosophy.",
            },
            {
                "id": f"{cid}-short-1",
                "type": "short",
                "title": f"Explain a Core {title} Concept",
                "question": f"In your own words, explain one real-world problem that {title} solves.",
                "hint": "Mention the input, process, and final benefit.",
            },
        ],
        "mini_project": mini_project,
    }


COURSES = [
    # A. Programming
    _course(
        "python", "Python", "Programming", "Beginner to Advanced", "6 Weeks",
        "Master Python from zero to building automation scripts, APIs, and AI-ready foundations.",
        [
            {"name": "CodeWithHarry", "language": "Hindi", "playlist": "Python Tutorial in Hindi", "level": "Beginner", "url": "https://www.youtube.com/@CodeWithHarry"},
            {"name": "Programming with Mosh", "language": "English", "playlist": "Python Full Course", "level": "Beginner", "url": "https://www.youtube.com/@programmingwithmosh"},
            {"name": "Vamsi Bhavani", "language": "Telugu", "playlist": "Python Full Course in Telugu", "level": "Beginner", "url": "https://www.youtube.com/@VamsiBhavani"},
            {"name": "Error Makes Clever", "language": "Tamil", "playlist": "Python Tutorial in Tamil", "level": "Beginner", "url": "https://www.youtube.com/@ErrorMakesClever"},
        ],
        "Personal Expense Tracker CLI with CSV export",
    ),
    _course("java", "Java", "Programming", "Beginner to Advanced", "8 Weeks", "Learn OOP, Collections, and backend-ready Java.",
            [{"name": "Telusko", "language": "English", "playlist": "Java Tutorial", "level": "Beginner", "url": "https://www.youtube.com/@Telusko"},
             {"name": "Apna College", "language": "Hindi", "playlist": "Java Placement Course", "level": "Beginner", "url": "https://www.youtube.com/@ApnaCollegeOfficial"}],
            "Student Grade Management Console App"),
    _course("c-programming", "C Programming", "Programming", "Beginner", "5 Weeks", "Build rock-solid programming fundamentals and pointers.",
            [{"name": "Neso Academy", "language": "English", "playlist": "C Programming", "level": "Beginner", "url": "https://www.youtube.com/@nesoacademy"}],
            "Library Book Inventory System in C"),
    _course("cpp", "C++", "Programming", "Beginner to Advanced", "6 Weeks", "Fast systems programming, STL, and competitive coding.",
            [{"name": "take U forward (Striver)", "language": "English", "playlist": "C++ & STL", "level": "Beginner", "url": "https://www.youtube.com/@takeUforward"}],
            "Bank Account Simulator using C++ OOP"),
    _course("javascript", "JavaScript", "Programming", "Beginner to Advanced", "6 Weeks", "Power interactive websites, async APIs, and modern apps.",
            [{"name": "Traversy Media", "language": "English", "playlist": "JavaScript Crash Course", "level": "Beginner", "url": "https://www.youtube.com/@TraversyMedia"}],
            "Interactive Weather & Task Dashboard"),
    _course("dsa", "Data Structures and Algorithms", "Programming", "Intermediate to Advanced", "10 Weeks", "Crack technical interviews with Arrays, Trees, Graphs, and DP.",
            [{"name": "Abdul Bari", "language": "English", "playlist": "Algorithms Course", "level": "Intermediate", "url": "https://www.youtube.com/@abdul_bari"},
             {"name": "NeetCode", "language": "English", "playlist": "Blind 75 & NeetCode 150", "level": "Intermediate", "url": "https://www.youtube.com/@NeetCode"}],
            "Pathfinding Visualizer (BFS & Dijkstra)"),

    # B. Artificial Intelligence
    _course("artificial-intelligence", "Artificial Intelligence", "Artificial Intelligence", "Beginner to Intermediate", "6 Weeks", "Understand search algorithms, reasoning, and modern AI systems.",
            [{"name": "DeepLearningAI", "language": "English", "playlist": "AI for Everyone", "level": "Beginner", "url": "https://www.youtube.com/@Deeplearningai"}],
            "Tic-Tac-Toe AI using Minimax"),
    _course("machine-learning", "Machine Learning", "Artificial Intelligence", "Beginner to Advanced", "8 Weeks", "Train supervised and unsupervised models using Scikit-Learn.",
            [{"name": "StatQuest", "language": "English", "playlist": "Machine Learning Clearly Explained", "level": "Beginner", "url": "https://www.youtube.com/@statquest"},
             {"name": "CampusX", "language": "Hindi", "playlist": "100 Days of ML", "level": "Beginner to Advanced", "url": "https://www.youtube.com/@campusx-official"}],
            "Student Placement Predictor"),
    _course("deep-learning", "Deep Learning", "Artificial Intelligence", "Intermediate to Advanced", "8 Weeks", "Build Neural Networks, CNNs, and RNNs with PyTorch.",
            [{"name": "Andrej Karpathy", "language": "English", "playlist": "Neural Networks: Zero to Hero", "level": "Intermediate", "url": "https://www.youtube.com/@AndrejKarpathy"}],
            "Handwritten Digit Recognizer (MNIST)"),
    _course("generative-ai", "Generative AI", "Artificial Intelligence", "Intermediate", "6 Weeks", "Create text, image, and RAG applications with foundation models.",
            [{"name": "Krish Naik", "language": "English", "playlist": "Generative AI Playlist", "level": "Intermediate", "url": "https://www.youtube.com/@krishnaik06"}],
            "PDF Study Notes Q&A Bot"),
    _course("nlp", "Natural Language Processing", "Artificial Intelligence", "Intermediate", "6 Weeks", "Process text, sentiment, embeddings, and transformers.",
            [{"name": "Hugging Face", "language": "English", "playlist": "Hugging Face Course", "level": "Intermediate", "url": "https://www.youtube.com/@HuggingFace"}],
            "Fake News & Sentiment Analyzer"),
    _course("computer-vision", "Computer Vision", "Artificial Intelligence", "Intermediate", "6 Weeks", "Teach computers to see using OpenCV and YOLO.",
            [{"name": "freeCodeCamp.org", "language": "English", "playlist": "OpenCV Course", "level": "Beginner", "url": "https://www.youtube.com/@freecodecamp"}],
            "Attendance System using Face Detection"),
    _course("llms", "Large Language Models", "Artificial Intelligence", "Intermediate to Advanced", "6 Weeks", "Master prompting, fine-tuning, LoRA, and evaluation of LLMs.",
            [{"name": "Andrej Karpathy", "language": "English", "playlist": "Intro to LLMs", "level": "Beginner to Advanced", "url": "https://www.youtube.com/@AndrejKarpathy"}],
            "Custom Study Summarizer API"),
    _course("ai-agents", "AI Agents", "Artificial Intelligence", "Intermediate to Advanced", "5 Weeks", "Build autonomous tool-using AI agents with memory and planning.",
            [{"name": "DeepLearningAI", "language": "English", "playlist": "AI Agents in LangGraph", "level": "Intermediate", "url": "https://www.youtube.com/@Deeplearningai"}],
            "Automated Research & Note-Taking Agent"),

    # C. Web Development
    _course("html", "HTML", "Web Development", "Beginner", "2 Weeks", "Structure accessible, semantic web pages from scratch.",
            [{"name": "Traversy Media", "language": "English", "playlist": "HTML Crash Course", "level": "Beginner", "url": "https://www.youtube.com/@TraversyMedia"}],
            "Personal Portfolio Page in HTML5"),
    _course("css", "CSS", "Web Development", "Beginner to Intermediate", "3 Weeks", "Style responsive UIs with Flexbox, Grid, and animations.",
            [{"name": "Kevin Powell", "language": "English", "playlist": "CSS Demystified", "level": "Beginner", "url": "https://www.youtube.com/@KevinPowell"}],
            "Responsive Pricing & Dashboard Cards"),
    _course("react", "React.js", "Web Development", "Intermediate", "6 Weeks", "Build fast, component-driven SPAs with hooks.",
            [{"name": "Chai aur Code", "language": "Hindi", "playlist": "Chai aur React", "level": "Beginner", "url": "https://www.youtube.com/@chaiaurcode"}],
            "Movie & Course Explorer SPA"),
    _course("nodejs", "Node.js", "Web Development", "Intermediate", "5 Weeks", "Build scalable REST APIs with Express.js.",
            [{"name": "Traversy Media", "language": "English", "playlist": "Node.js Crash Course", "level": "Intermediate", "url": "https://www.youtube.com/@TraversyMedia"}],
            "Student Notes REST API"),
    _course("fullstack", "Full Stack Development", "Web Development", "Intermediate to Advanced", "10 Weeks", "Combine frontend, backend, database, and cloud deployment.",
            [{"name": "freeCodeCamp.org", "language": "English", "playlist": "Full Stack Web Development", "level": "Intermediate", "url": "https://www.youtube.com/@freecodecamp"}],
            "Campus Event & Hackathon Portal"),
    _course("dbms", "Database Management", "Web Development", "Beginner to Intermediate", "5 Weeks", "Master relational databases, normalization, and SQL.",
            [{"name": "Gate Smashers", "language": "Hindi", "playlist": "DBMS Complete Playlist", "level": "Beginner", "url": "https://www.youtube.com/@GateSmashers"}],
            "College Library & Attendance Schema"),

    # D. Data Science
    _course("statistics", "Statistics", "Data Science", "Beginner to Intermediate", "5 Weeks", "Probability, distributions, and hypothesis testing.",
            [{"name": "StatQuest", "language": "English", "playlist": "Statistics Fundamentals", "level": "Beginner", "url": "https://www.youtube.com/@statquest"}],
            "Exam Score Distribution Analyzer"),
    _course("math-for-ai", "Mathematics for AI", "Data Science", "Intermediate", "6 Weeks", "Linear Algebra, Calculus, and Probability made visual.",
            [{"name": "3Blue1Brown", "language": "English", "playlist": "Essence of Linear Algebra", "level": "Beginner", "url": "https://www.youtube.com/@3blue1brown"}],
            "Linear Regression from Scratch in NumPy"),
    _course("numpy", "NumPy", "Data Science", "Beginner", "2 Weeks", "Fast vectorized numerical computing in Python.",
            [{"name": "codebasics", "language": "English", "playlist": "NumPy Tutorial", "level": "Beginner", "url": "https://www.youtube.com/@codebasics"}],
            "Image Grayscale Filter using NumPy"),
    _course("pandas", "Pandas", "Data Science", "Beginner to Intermediate", "3 Weeks", "Clean, transform, and analyze tabular datasets.",
            [{"name": "Alex The Analyst", "language": "English", "playlist": "Pandas Tutorial", "level": "Beginner", "url": "https://www.youtube.com/@AlexTheAnalyst"}],
            "Campus Placement Dataset Explorer"),
    _course("data-viz", "Data Visualization", "Data Science", "Beginner", "3 Weeks", "Tell stories with Matplotlib, Seaborn, and Power BI.",
            [{"name": "Alex The Analyst", "language": "English", "playlist": "Data Visualization", "level": "Beginner", "url": "https://www.youtube.com/@AlexTheAnalyst"}],
            "Climate Trend Dashboard"),
    _course("sql", "SQL", "Data Science", "Beginner to Intermediate", "4 Weeks", "Query, join, and aggregate real-world databases.",
            [{"name": "Alex The Analyst", "language": "English", "playlist": "SQL Basics to Advanced", "level": "Beginner", "url": "https://www.youtube.com/@AlexTheAnalyst"}],
            "E-Commerce Sales SQL Analysis"),
    _course("data-analytics", "Data Analytics", "Data Science", "Beginner to Intermediate", "6 Weeks", "End-to-end data cleaning, SQL, Python, and dashboards.",
            [{"name": "codebasics", "language": "English", "playlist": "Data Analyst Bootcamp", "level": "Beginner", "url": "https://www.youtube.com/@codebasics"}],
            "Netflix Content Strategy Analysis"),

    # E. Other Technologies
    _course("cybersecurity", "Cybersecurity", "Other Technologies", "Beginner to Intermediate", "6 Weeks", "Network security, ethical hacking basics, and OWASP Top 10.",
            [{"name": "NetworkChuck", "language": "English", "playlist": "Cybersecurity for Beginners", "level": "Beginner", "url": "https://www.youtube.com/@NetworkChuck"}],
            "Password Strength & Hash Checker"),
    _course("cloud-computing", "Cloud Computing", "Other Technologies", "Beginner to Intermediate", "6 Weeks", "AWS, Azure, and Google Cloud fundamentals.",
            [{"name": "freeCodeCamp.org", "language": "English", "playlist": "AWS Cloud Practitioner", "level": "Beginner", "url": "https://www.youtube.com/@freecodecamp"}],
            "Static Website Hosting on Cloud Storage"),
    _course("devops", "DevOps", "Other Technologies", "Intermediate", "6 Weeks", "Git, Docker, CI/CD pipelines, and Linux.",
            [{"name": "TechWorld with Nana", "language": "English", "playlist": "DevOps Bootcamp", "level": "Beginner", "url": "https://www.youtube.com/@TechWorldwithNana"}],
            "Dockerized Python FastAPI App"),
    _course("blockchain", "Blockchain", "Other Technologies", "Intermediate", "5 Weeks", "Decentralized ledgers and smart contracts.",
            [{"name": "Patrick Collins", "language": "English", "playlist": "Solidity & Foundry Course", "level": "Intermediate", "url": "https://www.youtube.com/@PatrickAlphaC"}],
            "Simple Voting Smart Contract"),
    _course("iot", "Internet of Things", "Other Technologies", "Beginner to Intermediate", "5 Weeks", "Connect sensors, ESP32, and cloud dashboards.",
            [{"name": "Paul McWhorter", "language": "English", "playlist": "Arduino Tutorials", "level": "Beginner", "url": "https://www.youtube.com/@paulmcwhorter"}],
            "Smart Room Temperature Monitor"),
    _course("android", "Android Development", "Other Technologies", "Beginner to Intermediate", "7 Weeks", "Build native Android apps using Kotlin & Jetpack Compose.",
            [{"name": "Philipp Lackner", "language": "English", "playlist": "Android Development", "level": "Intermediate", "url": "https://www.youtube.com/@PhilippLackner"}],
            "Student Habit & Study Tracker App"),
]

DEMO_NEWS = [
    {"title": "Open-Weight Multimodal Models Accelerate Student AI Projects", "category": "Generative AI", "source": "Career Pilot Tech Digest (Demo)", "published_at": "2026-12-09", "url": "https://huggingface.co/blog"},
    {"title": "Python 3.13 & FastAPI Tooling Updates for 2027", "category": "Programming", "source": "Python Weekly (Demo)", "published_at": "2026-12-08", "url": "https://www.python.org/blogs/"},
    {"title": "ISRO & SpaceTech Startups Open Student CubeSat Challenges", "category": "Space Technology", "source": "SpaceTech India (Demo)", "published_at": "2026-12-07", "url": "https://www.isro.gov.in/"},
]

EVENTS = [
    {"name": "Smart India Hackathon (SIH) Prep & Ideathon", "organizer": "AICTE & MoE (Demo)", "date": "2027-01-18", "deadline": "2027-01-05", "mode": "Offline", "is_free": True, "category": "Hackathons", "prize": "₹1,00,000", "url": "https://www.sih.gov.in/"},
    {"name": "Build Your First AI Agent in Python", "organizer": "Career Pilot Community (Demo)", "date": "2026-12-20", "deadline": "2026-12-19", "mode": "Online", "is_free": True, "category": "AI events", "prize": "Certificate", "url": "https://www.freecodecamp.org/"},
    {"name": "Full-Stack Web Dev Weekend Sprint", "organizer": "GDG Campus (Demo)", "date": "2027-01-10", "deadline": "2027-01-04", "mode": "Online", "is_free": True, "category": "Workshops", "prize": "Cloud Credits", "url": "https://gdg.community.dev/"},
]

PROJECTS = [
    {"title": "Smart Campus Attendance with Face Recognition", "category": "AIML projects", "difficulty": "Intermediate", "technologies": ["Python", "OpenCV", "SQLite"], "github": "https://github.com/topics/face-recognition-attendance"},
    {"title": "Student Expense & Mess Budget Tracker", "category": "Web development projects", "difficulty": "Beginner", "technologies": ["Python", "FastAPI", "SQLite"], "github": "https://github.com/topics/expense-tracker"},
    {"title": "IPL / Cricket Match Win Predictor", "category": "Data science projects", "difficulty": "Intermediate", "technologies": ["Python", "Pandas", "Scikit-Learn"], "github": "https://github.com/topics/ipl-prediction"},
]

OPPORTUNITIES = [
    {"title": "Software Engineering Intern (Python / Web)", "company": "TechNova Labs (Demo)", "type": "Internship", "stipend": "₹15,000 – ₹25,000 / month", "location": "Remote / Hyderabad", "url": "https://internshala.com/"},
    {"title": "Junior Data Analyst (Fresher)", "company": "InsightGrid Analytics (Demo)", "type": "Fresher Job", "stipend": "₹4.5 – ₹6.0 LPA", "location": "Bengaluru", "url": "https://www.linkedin.com/jobs/"},
    {"title": "AI & Machine Learning Intern", "company": "CloudMind AI (Demo)", "type": "Internship", "stipend": "₹20,000 / month", "location": "Remote", "url": "https://unstop.com/"},
]
