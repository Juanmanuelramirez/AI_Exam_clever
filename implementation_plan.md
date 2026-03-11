# Agentic Exam Simulator - Project Plan

An intelligent exam preparation platform powered by AWS Bedrock that helps students study for technical certifications through adaptive learning and dynamic AI-generated simulations.

## Project Vision
To revolutionize technical certification preparation by providing high-quality, personalized, and dynamic exam simulations that adapt to each student's learning pace and focus areas.

> [!IMPORTANT]
> The following architecture assumes AWS Bedrock (Claude 3 Haiku) as the primary LLM provider.
> **Deployment Region**: The application is configured to be deployed in the **Mexico (mx-central-1)** region.

> [!NOTE]
> This plan is based on the existing codebase but treats the design "from scratch" to ensure formal documentation.

## Proposed Changes

### Requirements

#### Functional Requirements
1. **AI Question Generation**:
   - Generate high-quality questions for various certifications (AWS, Azure, etc.) using Bedrock.
   - Support for multiple-choice and multi-select formats.
   - Detailed explanations for every answer choice.
2. **Adaptive Learning**:
   - Progressive question loading (start exam while questions generate in background).
   - Domain-based performance tracking.
   - Personalized study guide generation based on mistakes.
3. **Exam Modes**:
   - **Simulator Mode**: Instant feedback and explanations.
   - **Real Exam Mode**: Timed sessions, results at the end.
4. **Administration & RBAC**:
   - Role-based access (User vs. Admin).
   - Admin panel for user monitoring and exam catalog management.
   - AI-powered exam discovery (extract blueprint from official guides).
5. **Internationalization**:
   - Automatic UI translation using AWS Translate.

#### Non-Functional Requirements
- **Performance**: Initial questions generated in <30 seconds.
- **Scalability**: Support multiple concurrent students.
- **Security**: Secure authentication with social providers (Cognito/Amplify).
- **Usability**: Premium "Glassmorphism" UI with dark mode support.

## Technical Architecture

### Component Diagram (Conceptual)
```mermaid
graph TD
    Client[React Frontend] --> Auth[AWS Amplify Auth]
    Client --> DB[(Amazon DynamoDB)]
    Client --> Bedrock[AWS Bedrock - Claude]
    Client --> Translate[AWS Translate]
    
    subgraph AI Agents
        Bedrock -.-> Librarian[Librarian Agent]
        Bedrock -.-> Solver[Solver Agent]
        Bedrock -.-> Mentor[Mentor Agent]
    end
    
    Librarian --> DB
    Solver --> DB
    Mentor --> DB
```

### Services & AI
- **AWS Bedrock**: Core LLM for question generation and analysis.
- **AWS Translate**: Dynamic localization.
- **AWS Amplify**: Hosting and Authentication.

### Data Model (DynamoDB)
- **Exams Table**: `examId` (PK), name, provider, domains, weights, blueprint.
- **Questions Table**: `questionId` (PK), `examId` (SK), question, options, explanation, domain.
- **Attempts Table**: `attemptId` (PK), `userId` (SK), score, answers, timestamps.
- **Users Table**: `userId` (PK), profile, studyCommitment, streak.

## Project Roadmap

The development is divided into 5 major phases to ensure a stable and scalable platform.

### Phase 1: Core Foundation & Bedrock Integration
- Set up React 19 + Vite environment.
- Integrate AWS Bedrock (Solver Agent) for core question generation.
- Implement basic DynamoDB schema for Exams and Questions.

### Phase 2: Exam Simulation Experience
- Build the `SimulatorView` and `QuestionCard` components.
- Implement "Simulator Mode" (instant feedback).
- Develop "Real Exam Mode" with timer and final results.

### Phase 3: Adaptive Learning & Progressive Loading
- Implement "Librarian Agent" for exam blueprint discovery.
- Develop progressive question loading (background generation).
- Create the "Mentor Agent" for personalized study guide generation.

### Phase 4: Admin Management & Security
- Integrate AWS Amplify/Cognito for Authentication and RBAC.
- Build the Admin Dashboard for user management and exam cataloging.
- Implement the "Discover Exam" AI flow for admins.

### Phase 5: Polishing & Optimization
- Apply Premium Glassmorphism UI across all components.
- Implement dynamic translation with AWS Translate.
- Performance tuning and cost optimization for Bedrock calls.

## Success Metrics
- **Performance**: First block of questions generated in < 30 seconds for 95% of users.
- **Accuracy**: 90%+ user satisfaction with AI-generated question explanations.
- **Engagement**: 70%+ of users complete at least one full exam simulation.
- **Admin Efficiency**: New certifications can be added and bluesprinted in < 5 minutes.

## Verification Plan

### Automated Tests
- Unit tests for question generation logic.
- Integration tests for DynamoDB operations.

### Manual Verification
- Verify social login flow.
- Test "Real Exam Mode" with background question generation.
- Confirm admin "Discover Exam" functionality.
