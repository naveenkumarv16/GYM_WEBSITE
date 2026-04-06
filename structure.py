import os

# Define folder structure
folders = [
    "src/assets/images",
    "src/assets/videos",
    "src/components/Navbar",
    "src/components/Hero",
    "src/components/About",
    "src/components/Services",
    "src/components/Trainers",
    "src/components/Pricing",
    "src/components/Testimonials",
    "src/components/Footer",
    "src/pages",
    "src/styles"
]

# Define files to create
files = [
    "src/components/Navbar/Navbar.jsx",
    "src/components/Navbar/Navbar.scss",
    "src/components/Hero/Hero.jsx",
    "src/components/Hero/Hero.scss",
    "src/pages/Home.jsx",
    "src/pages/About.jsx",
    "src/pages/Contact.jsx",
    "src/styles/_variables.scss",
    "src/styles/_mixins.scss",
    "src/styles/global.scss",
    "src/App.jsx",
    "src/main.jsx"
]

# Create folders
for folder in folders:
    os.makedirs(folder, exist_ok=True)

# Create files
for file in files:
    with open(file, "w") as f:
        f.write("")  # Empty file (you can add boilerplate here)

print("Project structure created successfully!")