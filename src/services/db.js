/**
 * DynamoDB Service
 * Handles persistence for Exams, Questions, and Attempts.
 */

export const dbService = {
  getExams: async () => {
    return [
      { id: 'aws-csaa', name: 'AWS Certified Solutions Architect - Associate', provider: 'AWS' },
      { id: 'az-900', name: 'Azure Fundamentals', provider: 'Microsoft' }
    ]
  },

  getQuestions: async (examId) => {
    console.log(`[DB] Fetching questions for ${examId}...`)
    return [] // Questions are usually pushed here by the Librarian/Solver agents
  },

  saveAttempt: async (attempt) => {
    console.log(`[DB] Saving exam attempt for user...`)
    return { success: true, id: 'att_' + Date.now() }
  }
}
