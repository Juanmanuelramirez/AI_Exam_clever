# Agentic Exam Simulator (v2.0)

An intelligent exam preparation platform powered by **AWS Bedrock** that helps students study for technical certifications through adaptive learning and dynamic AI-generated simulations.

## 🚀 Key Features

- **AI Question Generation**: High-quality, dynamically generated questions using Claude 3 Haiku via Bedrock.
- **Adaptive Learning**: Progressive loading of questions and personalized study guides based on performance.
- **Premium UI**: Modern "Glassmorphism" aesthetic with a responsive dark mode experience.
- **Simulator & Real Mode**: Choice between instant feedback during practice or timed, realistic exam conditions.
- **Regional Deployment**: Optimized for deployment in **Mexico (mx-central-1)** for reduced latency and compliance.
- **Admin Dashboard**: Comprehensive management of certification blueprints and user analytics.

## 🛠 Tech Stack

- **Frontend**: React 19, Vite, Framer Motion (Animations), Lucide React (Icons).
- **Backend / AI**: AWS Bedrock (Claude 3), AWS DynamoDB, AWS Amplify (Auth & Hosting).
- **Styling**: Vanilla CSS with a focus on Glassmorphism design principles.

## 📂 Project Structure

```text
/src
  /components     # UI components (SimulatorView, QuestionCard, etc.)
  /services       # API integration for Bedrock and DynamoDB
  App.jsx         # Main application logic and routing
  index.css       # Core styles and design tokens
  main.jsx        # Entry point
index.html        # HTML template
package.json      # Dependencies and scripts
vite.config.js    # Vite configuration
```

## ⚙️ Getting Started

### Prerequisites
- Node.js (Latest LTS recommended)
- AWS Account with Bedrock access configured

### Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   *Note: Ensure `VITE_AWS_REGION` is set to `mx-central-1` as per the regional deployment strategy.*
4. Start the development server:
   ```bash
   npm run dev
   ```

## 📜 Implementation Plan
For detailed information about the project stages and technical design, refer to the [implementation_plan.md](implementation_plan.md) file.

---
Built with ❤️ by the Antigravity Team.
