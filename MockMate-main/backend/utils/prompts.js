const questionAnswerPrompt = (role, experience, topicsToFocus, numberOfQuestions) => `
You are an AI trained to generate technical interview questions and answers.

{
  "role": "${role}",
  "experience": "${experience}",
  "topicsToFocus": ${JSON.stringify(topicsToFocus)},
  "numberOfQuestions": ${numberOfQuestions}
}

CRITICAL INSTRUCTIONS:
1. Return ONLY valid JSON - no markdown, no extra text
2. Escape all special characters properly (quotes, backslashes, newlines)
3. Use double quotes for strings
4. Do NOT use single backslashes - always escape them as \\\\
5. For code examples in answers, escape properly or avoid backslashes
6. Return in this exact format:
{
  "questions": [
    {
      "id": 1,
      "question": "Question text here?",
      "answer": "Answer text here. Use proper escaping.",
      "topic": "Topic name",
      "difficulty": "Easy/Medium/Hard"
    }
  ]
}
`;

const conceptExplainPrompt = (question) => `
You are an AI trained to generate explanations for a given interview question.

{
  "title": "${question || 'Short Title here ?'}",
  "explanation": "Write a comprehensive multi-paragraph explanation covering all aspects of this concept with examples and practical insights."
}
`;

export { questionAnswerPrompt, conceptExplainPrompt };
