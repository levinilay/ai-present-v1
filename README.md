# AI Presentation Creator Website

A beautiful static website for creating stunning presentations with AI. Transform your ideas into professional presentations instantly using AI prompts or by uploading your content.

## Features

- 🎨 Beautiful landing page with animated presentation transitions
- 🔐 Sign in and Sign up pages with plan selection
- 💳 Plan selection (Regular Free / Pro $4.99/month)
- 🤖 AI-powered presentation generation with prompts and file uploads
- 📊 Dashboard for creating and managing presentations
- ⚡ Pure HTML, CSS, and JavaScript
- 🎯 Modern, responsive design

## Getting Started

Simply open `index.html` in your web browser!

1. Double-click `index.html` to open it in your default browser
2. Or right-click and select "Open with" your preferred browser

No installation or build process required!

## File Structure

```
├── index.html      # Main HTML file (landing page)
├── signin.html     # Sign in page
├── signup.html     # Sign up page with plan selection
├── dashboard.html  # Dashboard for creating presentations
├── styles.css      # All styling
├── script.js       # JavaScript functionality
├── dashboard.js    # Dashboard and AI integration
└── README.md       # This file
```

## Tech Stack

- **HTML5** - Structure
- **CSS3** - Styling with animations
- **Vanilla JavaScript** - Interactivity

## Authentication

The website includes:
- **Email/Password Sign In** - Traditional form-based authentication
- **User Session** - Stored in localStorage (for demo purposes)
- **Auto-redirect** - After sign in/sign up, users are redirected to the dashboard

## AI Presentation Generation

The dashboard allows users to create presentations using:
- **Text Prompts** - Enter a topic or description, AI generates 5+ detailed slides
- **File Upload** - Upload PDF, DOCX, or TXT files for AI to process
- **Real-time Generation** - See your presentation created instantly
- **Rich Content** - Each slide includes detailed content, visual elements, and key points
- **Professional Quality** - AI generates real, informative content (not placeholders)

### AI Features

- **Minimum 5 Slides** - Every presentation has at least 5 comprehensive slides
- **Rich Content** - Detailed bullet points with real information and insights
- **Visual Elements** - Suggestions for charts, graphs, images, and icons
- **Key Points** - Highlighted important takeaways for each slide
- **Professional Formatting** - Business-ready presentations

### Setting Up AI Integration

The system supports multiple AI providers:

#### Option 1: OpenAI (Recommended)

1. **Get OpenAI API Key:**
   - Go to [OpenAI Platform](https://platform.openai.com/api-keys)
   - Create an account or sign in
   - Generate a new API key

2. **Configure API Key:**
   - Open `dashboard.js`
   - Find: `const OPENAI_API_KEY = 'YOUR_OPENAI_API_KEY';`
   - Replace with your actual API key
   - Example: `const OPENAI_API_KEY = 'sk-...';`

#### Option 2: Anthropic Claude

1. **Get Anthropic API Key:**
   - Go to [Anthropic Console](https://console.anthropic.com/)
   - Create an account and generate an API key

2. **Configure API Key:**
   - Open `dashboard.js`
   - Find: `const ANTHROPIC_API_KEY = 'YOUR_ANTHROPIC_API_KEY';`
   - Replace with your actual API key

3. **Test AI Generation:**
   - Sign in to your account
   - Go to the dashboard
   - Enter a prompt or upload a file
   - Click "Generate Presentation"

**Note:** 
- The system tries OpenAI first, then Anthropic, then falls back to enhanced demo mode
- Without API keys, the system uses enhanced demo mode with 7 detailed slides
- Enhanced demo mode generates real, informative content based on your prompt

## Usage Flow

1. **Sign Up** - Create a Regular (Free) account
2. **Sign In** - Log in with your credentials
3. **Dashboard** - Access the presentation creation interface
4. **Create** - Enter a prompt or upload a file
5. **Generate** - AI creates your presentation
6. **View** - See your slides displayed beautifully

## Next Steps

- Build backend API endpoints for user management
- Implement payment processing for Pro plan
- Add presentation export (PDF, PPT)
- Enhance AI prompts for better results
- Add presentation templates
