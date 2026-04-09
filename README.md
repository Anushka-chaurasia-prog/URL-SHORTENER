# Shortyn - Premium URL Shortener

A modern, fast, and secure URL shortener built with Next.js App Router and a local SQLite database.

## 📂 Project Structure

```text
url-shortener/
├── app/
│   ├── api/
│   │   └── shorten/
│   │       └── route.js     # POST handler to create new short URLs
│   ├── [shortId]/
│   │   └── route.js         # GET handler for redirection
│   ├── globals.css          # Premium Vanilla CSS styling with animations
│   ├── layout.js            # Next.js Root Layout
│   └── page.js              # The main frontend user interface
├── lib/
│   └── db.js                # SQLite Database connection and Schema initialization
├── package.json             # NPM dependencies & scripts
├── jsconfig.json            # Path alias configuration (@/*)
└── database.sqlite          # (Auto-generated) SQLite DB storing the URLs
```

## 🚀 How to Run Independently

### Prerequisites
- You must have **Node.js** (v18 or higher) installed on your system.
- You must have **npm** (Node Package Manager), which comes with Node.js.

### Step-by-Step Instructions

1. **Open a Terminal** (Command Prompt or PowerShell) and navigate into the project folder:
   ```cmd
   cd path/to/url-shortener
   ```

2. **Install Dependencies**
   Run the following command to download all required packages (Next.js, React, better-sqlite3, nanoid):
   ```cmd
   npm install
   ```

3. **Start the Development Server**
   ```cmd
   npm run dev
   ```

4. **Open the Application**
   Open your preferred web browser and navigate to:
   ```text
   http://localhost:3000
   ```

### Technical Details
- The very first time you run the API to shorten a URL, a `database.sqlite` file will automatically be created in the root folder.
- All URL mappings and click analytics are stored locally in that file. No external database servers are required!
