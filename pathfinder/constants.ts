
import type { Feature } from './types';
import {
  BrainIcon,
  ChatIcon,
  SearchIcon,
  RoadmapIcon,
  DashboardIcon,
  ResumeIcon,
  InterviewIcon,
  QuizIcon,
  FeedbackIcon,
  CurriculumIcon,
} from './components/icons';

export const FEATURES: Feature[] = [
  {
    id: 1,
    title: 'Career DNA Profiling',
    description: "Analyzes a student's profile to define their unique career strengths and ideal paths.",
    icon: BrainIcon,
    promptTemplate: `Analyze this student's profile and describe their Career DNA.
Input: 
- Skills: {skills}
- Interests: {interests}
- Academic Background: {academic_background}
- Project Experience: {project_experience}
- Personality Traits: {personality_traits}

Output in markdown format:
1.  **Key Strengths**: 
2.  **Soft Skills Summary**:
3.  **Ideal Career Fields**:
4.  **Recommended Skill Improvements**:`,
    inputFields: [
      { name: 'skills', placeholder: 'e.g., Python, React, Data Analysis', type: 'textarea', rows: 2 },
      { name: 'interests', placeholder: 'e.g., Machine Learning, UX Design, Sustainable Tech', type: 'textarea', rows: 2 },
      { name: 'academic_background', placeholder: 'e.g., B.S. in Computer Science, GPA: 3.8', type: 'textarea', rows: 2 },
      { name: 'project_experience', placeholder: 'e.g., Developed a mobile app for...', type: 'textarea', rows: 3 },
      { name: 'personality_traits', placeholder: 'e.g., Analytical, collaborative, problem-solver', type: 'textarea', rows: 2 },
    ],
  },
  {
    id: 2,
    title: 'Career Mentor',
    description: 'Acts as a career guide to provide professional counseling on internships, learning, and careers.',
    icon: ChatIcon,
    promptTemplate: `Act as PathFinder Mentor, a professional, encouraging, and knowledgeable career counselor.
Student query: {question}

Provide a response in markdown format that includes:
1.  **Step-by-step Advice**: Break down the answer into actionable steps.
2.  **Real-world Examples**: Illustrate your points with concrete examples.
3.  **Related Online Resources**: Suggest specific, high-quality resources (like courses on LinkedIn Learning, Coursera, edX, or relevant articles/tools).`,
    inputFields: [{ name: 'question', placeholder: 'e.g., How can I find a good software engineering internship?', type: 'textarea', rows: 4 }],
  },
  {
    id: 3,
    title: 'Smart Job Fit Engine',
    description: 'Matches a student profile to a list of suitable jobs or internships with a probability score.',
    icon: SearchIcon,
    promptTemplate: `Match this student profile to the provided list of internships or jobs.
Student Profile:
- Skills: {skills}
- CGPA: {cgpa}
- Course: {course}
- Experience: {experience}
- Career Interests: {career_interests}

Job List:
{job_list}

Output in markdown format:
1.  **Top 3 Job Matches**: For each match, provide detailed reasoning for why it's a good fit.
2.  **Skill Gaps**: For each of the top 3 roles, identify any skill gaps.
3.  **Probability Score**: Provide a job fit probability score (0–100%) for each of the top 3 matches.`,
    inputFields: [
      { name: 'skills', placeholder: 'e.g., JavaScript, Node.js, AWS', type: 'textarea', rows: 2 },
      { name: 'cgpa', placeholder: 'e.g., 3.7/4.0', type: 'text' },
      { name: 'course', placeholder: 'e.g., Master of Information Systems', type: 'text' },
      { name: 'experience', placeholder: 'e.g., 1 year internship at TechCorp', type: 'textarea', rows: 2 },
      { name: 'career_interests', placeholder: 'e.g., Cloud computing, backend development', type: 'textarea', rows: 2 },
      { name: 'job_list', placeholder: 'Paste job titles, required skills, location, etc. here.', type: 'textarea', rows: 5 },
    ],
  },
  {
    id: 4,
    title: 'Dynamic Skill Roadmap',
    description: 'Generates a personalized 6-month learning path to help students achieve their career goals.',
    icon: RoadmapIcon,
    promptTemplate: `Create a detailed 6-month learning roadmap for this student.
Current Skills: {skills}
Career Goal: {goal}

The roadmap should be in markdown format and include:
-   **Weekly Learning Focus**: A week-by-week breakdown of topics.
-   **Free Course Links**: Links to high-quality, free courses (e.g., on Coursera, edX, YouTube).
-   **Practical Project Ideas**: Suggestions for hands-on projects to build a portfolio.
-   **Monthly Milestones**: Clear, achievable milestones for each month to track progress.`,
    inputFields: [
      { name: 'skills', placeholder: 'e.g., Basic Python, HTML/CSS', type: 'textarea', rows: 2 },
      { name: 'goal', placeholder: 'e.g., Become a Full-Stack Web Developer', type: 'text' },
    ],
  },
  {
    id: 5,
    title: 'Admin Dashboard Analytics',
    description: "Summarizes a department's employability data for college administrators.",
    icon: DashboardIcon,
    promptTemplate: `Summarize the employability data for this department based on the provided dataset.
Input Dataset: 
{student_dataset}

Output a concise summary in markdown format:
1.  **Skill Heatmap Summary**: Identify the most common and rarest skills in the department.
2.  **Top 5 Skill Gaps**: What are the most critical skills missing for current job market demands?
3.  **Placement Rate Trend**: Analyze and describe the trend in placement rates.
4.  **Actionable Suggestions**: Provide concrete suggestions to improve the department's employability metrics.`,
    inputFields: [{ name: 'student_dataset', placeholder: 'Paste student data here: skills, placements, test scores, job fit %', type: 'textarea', rows: 10 }],
  },
  {
    id: 6,
    title: 'Resume Analyzer',
    description: 'Evaluates and scores a student resume, offering strengths, improvements, and keyword suggestions.',
    icon: ResumeIcon,
    promptTemplate: `Evaluate this resume text and provide feedback in markdown format.
Resume Text:
{resume_text}

Output:
1.  **Resume Score**: A score out of 10, with a brief justification.
2.  **Top 3 Strengths**: What the resume does well.
3.  **Top 3 Improvements**: Specific, actionable advice for what to improve.
4.  **ATS Keyword Suggestions**: Recommend keywords to add for better job visibility, tailored to common roles for this profile.`,
    inputFields: [{ name: 'resume_text', placeholder: 'Paste the full text of the resume here.', type: 'textarea', rows: 15 }],
  },
  {
    id: 7,
    title: 'Interview Preparation',
    description: 'Generates mock interview questions based on a job role and student profile.',
    icon: InterviewIcon,
    promptTemplate: `Generate 10 mock interview questions based on the provided job role and student profile. Include a mix of technical, behavioral, and situational questions.
Job Role: {title}
Student Profile:
- Skills: {skills}
- Experience: {experience}
- Education: {education}

Output the questions in a numbered list (markdown format). Clearly separate them into "Technical Questions" and "Behavioral/HR Questions".`,
    inputFields: [
      { name: 'title', placeholder: 'e.g., Data Scientist', type: 'text' },
      { name: 'skills', placeholder: 'e.g., Python, Pandas, Scikit-learn, SQL', type: 'textarea', rows: 2 },
      { name: 'experience', placeholder: 'e.g., Research assistant for a machine learning project', type: 'textarea', rows: 3 },
      { name: 'education', placeholder: 'e.g., M.S. in Data Science', type: 'textarea', rows: 2 },
    ],
  },
  {
    id: 8,
    title: 'Skill Assessment',
    description: 'Creates a quick multiple-choice quiz to test knowledge on a specific skill.',
    icon: QuizIcon,
    promptTemplate: `Create a short 5-question multiple-choice quiz for the skill: {skill_name}.
Each question should have 4 options (A, B, C, D) with only one correct answer.
After the questions, provide a separate answer key with a brief explanation for each correct answer.

Format the output in markdown as follows:

**Quiz: {skill_name}**

**1. [Question 1]**
   - A) [Option A]
   - B) [Option B]
   - C) [Option C]
   - D) [Option D]

... (and so on for 5 questions)

---

**Answer Key**

1.  **Correct Answer**: [Correct option letter] - **Explanation**: [Brief explanation].
2.  ... (and so on for 5 answers)`,
    inputFields: [{ name: 'skill_name', placeholder: 'e.g., React.js Hooks', type: 'text' }],
  },
  {
    id: 9,
    title: 'Student Feedback Summary',
    description: 'Summarizes a collection of student feedback or survey responses.',
    icon: FeedbackIcon,
    promptTemplate: `Summarize the following student feedback responses.
Feedback Responses:
{feedback_responses}

Structure the summary in markdown format, highlighting:
1.  **Common Issues**: Identify the most frequently mentioned problems or concerns.
2.  **Positive Points**: What did students appreciate the most?
3.  **Suggested Improvements**: Collate the actionable suggestions made by students.`,
    inputFields: [{ name: 'feedback_responses', placeholder: 'Paste raw student feedback or survey responses here.', type: 'textarea', rows: 15 }],
  },
  {
    id: 10,
    title: 'Curriculum Feedback Analyzer',
    description: 'Suggests curriculum changes by analyzing employability data and industry skill demands.',
    icon: CurriculumIcon,
    promptTemplate: `Analyze the provided student employability data and current industry skill requirements.
Student Employability & Skill Data:
{employability_data}

Current Industry Skill Requirements:
{industry_requirements}

Based on the analysis, suggest 5 specific, actionable curriculum changes to better align college courses with market needs. Present the suggestions in a numbered list (markdown format) with a clear rationale for each.`,
    inputFields: [
      { name: 'employability_data', placeholder: 'e.g., Students strong in Java, but low placement in web dev roles. High demand for cloud skills.', type: 'textarea', rows: 5 },
      { name: 'industry_requirements', placeholder: 'e.g., Job postings for entry-level developers demand React, Docker, and CI/CD experience.', type: 'textarea', rows: 5 },
    ],
  },
];