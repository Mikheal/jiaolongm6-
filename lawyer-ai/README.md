# Personal Lawyer AI - Your AI Legal Assistant for Indian Law

An AI-powered legal assistant that provides guidance and information on Indian law. This application helps Indian citizens understand their legal rights, procedures, and options across various legal domains.

## Features

- 🤖 **AI-Powered Legal Assistance**: Get instant answers to legal questions using advanced AI
- ⚖️ **Comprehensive Coverage**: Covers 7 major legal domains:
  - Criminal Law (IPC, CrPC, arrests, bail)
  - Civil Law (contracts, disputes, procedures)
  - Family Law (marriage, divorce, custody, inheritance)
  - Property Law (real estate, land disputes, tenancy)
  - Consumer Rights (complaints, product issues)
  - Labor Law (employment, workplace rights)
  - Constitutional Rights (fundamental rights, RTI, PIL)
- 💬 **Interactive Chat Interface**: Natural conversation with the AI lawyer
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- 🎯 **Domain-Specific Guidance**: Select your legal domain for focused assistance
- 📝 **Sample Questions**: Quick start with common legal queries

## Technology Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **AI**: OpenAI GPT-4o-mini
- **Deployment**: Vercel-ready

## Prerequisites

- Node.js 18+ installed
- OpenAI API key (get one at https://platform.openai.com/api-keys)

## Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd lawyer-ai
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   - Copy `.env.example` to `.env.local`:
     ```bash
     cp .env.example .env.local
     ```
   - Edit `.env.local` and add your OpenAI API key:
     ```
     OPENAI_API_KEY=your_actual_openai_api_key_here
     ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. **Select a Legal Domain**: Choose the area of law relevant to your question
2. **Ask Your Question**: Type your legal query in the chat interface
3. **Get AI Guidance**: Receive detailed legal information and guidance
4. **Continue Conversation**: Ask follow-up questions for clarification

### Sample Questions

- "What are my rights if I'm arrested?"
- "How do I file a consumer complaint?"
- "What is the process for divorce in India?"
- "How can I check property ownership documents?"
- "What are my rights as an employee?"
- "How do I file an RTI application?"

## Important Disclaimer

⚠️ **This application provides legal information, NOT legal advice or representation.**

- The AI assistant offers general legal information based on Indian laws
- It is not a substitute for professional legal counsel
- For specific legal matters, always consult a qualified lawyer registered with the Bar Council of India
- The information provided should not be relied upon as legal advice

## Project Structure

```
lawyer-ai/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # API endpoint for AI chat
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Main page
│   └── globals.css               # Global styles
├── components/
│   ├── ChatInterface.tsx         # Main chat component
│   ├── MessageBubble.tsx         # Message display component
│   ├── LegalDomainSelector.tsx   # Domain selection component
│   └── SampleQuestions.tsx       # Sample questions component
├── lib/
│   ├── legal-prompts.ts          # AI system prompts and legal data
│   └── types.ts                  # TypeScript type definitions
├── .env.local                    # Environment variables (not in git)
├── .env.example                  # Example environment variables
└── package.json                  # Dependencies
```

## API Configuration

The application uses OpenAI's GPT-4o-mini model for generating responses. You can modify the model or parameters in `app/api/chat/route.ts`:

```typescript
const completion = await openai.chat.completions.create({
  model: 'gpt-4o-mini',  // Change model here
  messages: chatMessages,
  temperature: 0.7,       // Adjust creativity (0-1)
  max_tokens: 2000,       // Maximum response length
});
```

## Customization

### Adding New Legal Domains

Edit `lib/legal-prompts.ts` and add to the `LEGAL_DOMAINS` array:

```typescript
{ 
  id: 'new-domain', 
  name: 'New Domain', 
  description: 'Description here' 
}
```

### Modifying AI Behavior

Update the `INDIAN_LEGAL_SYSTEM_PROMPT` in `lib/legal-prompts.ts` to adjust how the AI responds.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Add your `OPENAI_API_KEY` in Vercel's environment variables
4. Deploy!

### Deploy to Other Platforms

This is a standard Next.js application and can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## Legal Compliance

This application is designed to provide general legal information about Indian law. It:
- Does not create an attorney-client relationship
- Does not provide legal advice for specific situations
- Should not be used as a substitute for professional legal counsel
- Provides information based on publicly available legal knowledge

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues, questions, or suggestions, please open an issue on the project repository.

## Acknowledgments

- Built with Next.js and React
- Powered by OpenAI's GPT models
- Designed to serve the Indian legal community

---

**Made with ❤️ for the people of India**
