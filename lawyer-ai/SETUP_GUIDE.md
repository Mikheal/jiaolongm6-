# Personal Lawyer AI - Complete Setup Guide

## 🎯 Quick Start

Get your Personal Lawyer AI up and running in 5 minutes!

### Step 1: Navigate to Project Directory
```bash
cd /vercel/sandbox/lawyer-ai
```

### Step 2: Install Dependencies (Already Done)
```bash
npm install
```

### Step 3: Configure OpenAI API Key

1. **Get your OpenAI API Key**:
   - Visit https://platform.openai.com/api-keys
   - Sign up or log in to your OpenAI account
   - Click "Create new secret key"
   - Copy the API key (it starts with `sk-`)

2. **Add the API key to your environment**:
   ```bash
   # Edit the .env.local file
   nano .env.local
   ```
   
   Replace `your_openai_api_key_here` with your actual API key:
   ```
   OPENAI_API_KEY=sk-your-actual-key-here
   ```

### Step 4: Run the Application
```bash
npm run dev
```

### Step 5: Open in Browser
Navigate to: **http://localhost:3000**

---

## 🎨 Features Demonstrated

### ✅ Working Features:
1. **Beautiful UI**: Modern, responsive design with gradient backgrounds
2. **Legal Domain Selection**: 8 different legal domains to choose from
3. **Interactive Chat**: Real-time conversation with AI lawyer
4. **Sample Questions**: Quick start with common legal queries
5. **Message History**: Conversation tracking with timestamps
6. **New Chat**: Reset conversation and start fresh
7. **Responsive Design**: Works on desktop, tablet, and mobile
8. **Loading States**: Animated loading indicators
9. **Error Handling**: Graceful error messages

### 📋 Legal Domains Covered:
- **Criminal Law**: IPC, arrests, bail, criminal procedures
- **Civil Law**: Contracts, disputes, civil procedures
- **Family Law**: Marriage, divorce, custody, inheritance
- **Property Law**: Real estate, land disputes, tenancy
- **Consumer Rights**: Product issues, service complaints
- **Labor Law**: Employment, workplace rights, wages
- **Constitutional Rights**: Fundamental rights, RTI, PIL
- **General Query**: For questions that don't fit specific categories

---

## 🧪 Testing the Application

### Test 1: Domain Selection
1. Click on different legal domains (Criminal Law, Family Law, etc.)
2. Notice the selected domain highlights in blue
3. The AI will focus responses on the selected domain

### Test 2: Sample Questions
1. Click on any sample question
2. It will populate the input field
3. Click "Send" to get AI response

### Test 3: Custom Questions
Try asking:
- "What are my rights if I'm arrested?"
- "How do I file a consumer complaint?"
- "What is the process for divorce in India?"
- "How can I check property ownership documents?"

### Test 4: New Chat
1. Start a conversation
2. Click "New Chat" button
3. Conversation resets and you're back to the welcome screen

---

## 🔧 Troubleshooting

### Issue: "API authentication failed"
**Solution**: Check your `.env.local` file and ensure your OpenAI API key is correct.

### Issue: Port 3000 already in use
**Solution**: 
```bash
# Kill the process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- -p 3001
```

### Issue: Build errors
**Solution**:
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

---

## 📱 Mobile Testing

The application is fully responsive. To test on mobile:

1. **Using Browser DevTools**:
   - Open Chrome DevTools (F12)
   - Click the device toolbar icon (Ctrl+Shift+M)
   - Select different device sizes

2. **On Actual Device**:
   - Find your local IP: `ifconfig` or `ipconfig`
   - Access from mobile: `http://YOUR_IP:3000`

---

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variable in Vercel dashboard
# OPENAI_API_KEY=your_key_here
```

### Option 2: Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy --prod
```

### Option 3: Docker
```dockerfile
# Create Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
# Build and run
docker build -t lawyer-ai .
docker run -p 3000:3000 -e OPENAI_API_KEY=your_key lawyer-ai
```

---

## 🎓 Understanding the Code

### Project Structure
```
lawyer-ai/
├── app/
│   ├── api/chat/route.ts      # Backend API for AI chat
│   ├── layout.tsx             # Root layout with metadata
│   ├── page.tsx               # Main page (renders ChatInterface)
│   └── globals.css            # Global styles and animations
├── components/
│   ├── ChatInterface.tsx      # Main chat component (state management)
│   ├── MessageBubble.tsx      # Individual message display
│   ├── LegalDomainSelector.tsx # Domain selection UI
│   └── SampleQuestions.tsx    # Sample questions grid
├── lib/
│   ├── legal-prompts.ts       # AI system prompts and legal data
│   └── types.ts               # TypeScript interfaces
└── .env.local                 # Environment variables (API key)
```

### Key Components

**ChatInterface.tsx**: Main component managing:
- Message state
- Domain selection
- API calls
- User interactions

**API Route (app/api/chat/route.ts)**: 
- Receives messages from frontend
- Calls OpenAI API with legal system prompt
- Returns AI response

**Legal Prompts (lib/legal-prompts.ts)**:
- Comprehensive Indian legal system prompt
- Domain definitions
- Sample questions

---

## 🔐 Security Best Practices

1. **Never commit `.env.local`** - It's in `.gitignore`
2. **Use environment variables** for API keys
3. **Implement rate limiting** in production
4. **Add authentication** for production use
5. **Monitor API usage** to control costs

---

## 💰 Cost Estimation

Using GPT-4o-mini:
- **Cost**: ~$0.15 per 1M input tokens, ~$0.60 per 1M output tokens
- **Average query**: ~500 input + 1000 output tokens
- **Cost per query**: ~$0.0007 (less than 1 cent)
- **100 queries**: ~$0.07
- **1000 queries**: ~$0.70

Very affordable for personal or small-scale use!

---

## 🎯 Next Steps & Enhancements

### Potential Improvements:
1. **User Authentication**: Add login/signup
2. **Conversation History**: Save to database (PostgreSQL/MongoDB)
3. **Document Upload**: Analyze legal documents (PDF, DOCX)
4. **Voice Input**: Speech-to-text for queries
5. **Multi-language**: Support Hindi, Tamil, Telugu, etc.
6. **Legal Resources**: Link to actual Indian legal documents
7. **Lawyer Directory**: Connect users with real lawyers
8. **Case Tracking**: Track ongoing legal cases
9. **Notifications**: Remind users of court dates, deadlines
10. **Mobile App**: React Native version

---

## 📞 Support & Resources

### Helpful Links:
- **OpenAI Documentation**: https://platform.openai.com/docs
- **Next.js Documentation**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Indian Legal Resources**: 
  - https://www.indiacode.nic.in/
  - https://main.sci.gov.in/
  - https://districts.ecourts.gov.in/

### Getting Help:
- Check the README.md for general information
- Review code comments for implementation details
- OpenAI API issues: https://help.openai.com/
- Next.js issues: https://github.com/vercel/next.js/discussions

---

## ✅ Verification Checklist

Before considering the project complete, verify:

- [x] Project builds without errors (`npm run build`)
- [x] Development server starts (`npm run dev`)
- [x] Application loads in browser
- [x] Legal domain selection works
- [x] Sample questions populate input
- [x] Chat interface sends messages
- [x] AI responds (with valid API key)
- [x] New Chat button resets conversation
- [x] Responsive design works on mobile
- [x] Error handling works gracefully
- [x] Loading states display correctly

---

## 🎉 Congratulations!

You now have a fully functional Personal Lawyer AI Agent for Indian law! 

**Remember**: This provides legal information, not legal advice. Always consult a qualified lawyer for specific legal matters.

---

**Made with ❤️ for the people of India**
