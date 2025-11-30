# Portfolio Project

This is a modern, animated portfolio website built with [Next.js](https://nextjs.org/), [Tailwind CSS](https://tailwindcss.com/), and [Framer Motion](https://www.framer.com/motion/).

## 📂 Project Structure

Here's a quick overview of the important files and folders:

- **`src/app`**: Contains the main pages of the website.
  - `page.tsx`: The main homepage that assembles all the sections.
  - `layout.tsx`: The main layout file (includes fonts and global settings).
  - `globals.css`: Global styles and Tailwind directives.
- **`src/components`**: Contains the individual sections of the website. **This is where you will do most of your customization.**
  - `Hero.tsx`: The top section with the 3D background and main title.
  - `AboutSection.tsx`: The "About Me" section.
  - `WorkSection.tsx`: The "Selected Work" / Projects section.
  - `ContactSection.tsx`: The bottom section with contact info.
  - `Header.tsx`: The navigation bar.
  - `Footer.tsx`: The footer with social links.
- **`public`**: Store your images, icons, and static assets here.

---

## 🛠️ How to Customize

You can personalize this portfolio by editing the files in `src/components`. Here is what you can change:

### 1. Hero Section (Name & Title)
- **File**: `src/components/Hero.tsx`
- **What to change**:
  - Look for the text `DESIGNER` and `DEVELOPER` to change the main title.
  - Update the paragraph text: *"I craft digital experiences..."* to your own bio.

### 2. About Me
- **File**: `src/components/AboutSection.tsx`
- **What to change**:
  - Update the text inside the `<p>` tags to tell your story.

### 3. Projects / Work
- **File**: `src/components/WorkSection.tsx`
- **What to change**:
  - Look for the `projects` array (or the list of project items).
  - Change the `title`, `category`, and `image` paths for each project.
  - **Images**: Put your project screenshots in the `public` folder and reference them like `/my-image.jpg`.

### 4. Contact Info
- **File**: `src/components/ContactSection.tsx`
- **What to change**:
  - Find `hello@example.com` and replace it with your actual email address.
  - Update the `href="mailto:..."` link as well.

### 5. Social Links
- **File**: `src/components/Footer.tsx` (or `Header.tsx` if present there)
- **What to change**:
  - Update the links to your LinkedIn, GitHub, Instagram, etc.

---

## 🚀 Installation Instructions

Follow these steps to set up the project on a new computer:

### Prerequisites
- **Node.js**: You need to have Node.js installed. [Download it here](https://nodejs.org/) (LTS version recommended).
- **Git**: Recommended for version control. [Download it here](https://git-scm.com/).

### Steps
1.  **Unzip the file**: Extract the `.rar` file to a folder on your computer.
2.  **Open Terminal**:
    - Navigate to the project folder.
    - Right-click inside the folder and select "Open in Terminal" (or Command Prompt).
3.  **Install Dependencies**:
    Run the following command to install all necessary libraries:
    ```bash
    npm install
    ```
4.  **Run the Development Server**:
    Start the project locally by running:
    ```bash
    npm run dev
    ```
5.  **View the Site**:
    Open your web browser and go to [http://localhost:3000](http://localhost:3000).

---

## 🌐 How to Deploy on Vercel

Vercel is the easiest way to deploy Next.js apps for free.

1.  **Push to GitHub**:
    - Create a new repository on [GitHub](https://github.com/).
    - Run these commands in your project terminal:
      ```bash
      git init
      git add .
      git commit -m "Initial commit"
      git branch -M main
      git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
      git push -u origin main
      ```
      *(Replace the URL with your actual GitHub repository URL)*

2.  **Deploy on Vercel**:
    - Go to [Vercel.com](https://vercel.com/) and sign up/login.
    - Click **"Add New..."** -> **"Project"**.
    - Select your GitHub repository and click **"Import"**.
    - In the "Configure Project" screen, you can usually leave everything as default.
    - Click **"Deploy"**.

3.  **Done!**:
    - Vercel will build your site and give you a live URL (e.g., `your-project.vercel.app`) that you can share with the world.
