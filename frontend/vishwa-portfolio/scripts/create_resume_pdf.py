from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen import canvas

path = r"D:\Portfolio\frontend\vishwa-portfolio\public\Vishwaraj_Magar_Resume.pdf"
c = canvas.Canvas(path, pagesize=letter)
w, h = letter
y = h - 0.75 * inch

c.setFont("Helvetica-Bold", 16)
c.drawString(0.75 * inch, y, "Vishwaraj Magar")
y -= 18
c.setFont("Helvetica", 11)
c.drawString(0.75 * inch, y, "Software Developer | Full Stack .NET Developer")
y -= 14
c.drawString(0.75 * inch, y, "vishwarajmagar09@gmail.com | +91 9172776574 | India")
y -= 28

c.setFont("Helvetica-Bold", 12)
c.drawString(0.75 * inch, y, "Profile")
y -= 16
c.setFont("Helvetica", 10)
profile = (
    "Full-Stack .NET Developer with 2 years of hands-on experience delivering scalable, "
    "secure, and performance-optimized web and desktop applications. Strong expertise in "
    "C#, ASP.NET MVC, ASP.NET Core, Web API, and SQL Server, with practical experience in "
    "RESTful API development, business logic, database operations, and performance optimization."
)
for line in simpleSplit(profile, "Helvetica", 10, w - 1.5 * inch):
    c.drawString(0.75 * inch, y, line)
    y -= 13
y -= 10

c.setFont("Helvetica-Bold", 12)
c.drawString(0.75 * inch, y, "Experience")
y -= 16

jobs = [
    (
        "Quad One Technologies — Software Engineer | Hyderabad | Apr 2026 – Present",
        [
            "Developed web applications using C#, ASP.NET Core, Web API, Angular, and SQL Server.",
            "Developed and integrated RESTful APIs.",
            "Worked on User Portal and Admin Portal features and workflows.",
            "Implemented ADO.NET, Entity Framework Core, LINQ, and Stored Procedures.",
            "Developed responsive Angular UI components.",
            "Performed API integration, debugging, testing, bug fixing, and performance optimization.",
            "Used Git, Visual Studio, SQL Server, Swagger, and Azure DevOps.",
        ],
    ),
    (
        "Gaya Software and Technology — Software Developer | Pune | Aug 2024 – Apr 18, 2026",
        [
            "Developed applications using C#, ASP.NET MVC, ASP.NET Core, Web API, and SQL Server.",
            "Developed RESTful APIs and backend business logic.",
            "Worked with Angular, JavaScript, HTML, CSS, Bootstrap, jQuery, and AJAX.",
            "Implemented ADO.NET, Entity Framework, LINQ, and Stored Procedures.",
            "Worked on payment gateway integration and transaction workflows.",
            "Implemented authentication, authorization, and data validation.",
            "Performed debugging, testing, API integration, and production support.",
            "Followed Agile/Scrum practices.",
        ],
    ),
]

for title, bullets in jobs:
    if y < 1.5 * inch:
        c.showPage()
        y = h - 0.75 * inch
    c.setFont("Helvetica-Bold", 10)
    for line in simpleSplit(title, "Helvetica-Bold", 10, w - 1.5 * inch):
        c.drawString(0.75 * inch, y, line)
        y -= 13
    c.setFont("Helvetica", 10)
    for bullet in bullets:
        for line in simpleSplit("• " + bullet, "Helvetica", 10, w - 1.7 * inch):
            if y < 0.75 * inch:
                c.showPage()
                y = h - 0.75 * inch
            c.drawString(0.9 * inch, y, line)
            y -= 12
    y -= 8

if y < 2 * inch:
    c.showPage()
    y = h - 0.75 * inch

c.setFont("Helvetica-Bold", 12)
c.drawString(0.75 * inch, y, "Education")
y -= 16
c.setFont("Helvetica", 10)
c.drawString(0.75 * inch, y, "Bachelor of Computer Science")
y -= 13
c.drawString(0.75 * inch, y, "Savitribai Phule Pune University | 2021 – 2024")
y -= 20

c.setFont("Helvetica-Bold", 12)
c.drawString(0.75 * inch, y, "Technical Skills")
y -= 16
c.setFont("Helvetica", 10)
skills = (
    "Frontend: HTML, CSS, JavaScript, TypeScript, Angular, Bootstrap, jQuery, AJAX. "
    "Backend: C#, ASP.NET, ASP.NET MVC, ASP.NET Core, ASP.NET Web API, RESTful API. "
    "Database: SQL Server, Stored Procedures, ADO.NET, Entity Framework, LINQ. "
    "Cloud/DevOps: Microsoft Azure, Azure DevOps, CI/CD, Git."
)
for line in simpleSplit(skills, "Helvetica", 10, w - 1.5 * inch):
    if y < 0.75 * inch:
        c.showPage()
        y = h - 0.75 * inch
    c.drawString(0.75 * inch, y, line)
    y -= 13

c.save()
print(path)
