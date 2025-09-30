// Enhanced mock data generator for better demo experience

import type { JobRequirements, Candidate } from "@/lib/types"

const mockNames = [
  "Alex Johnson", "Taylor Smith", "Jordan Rivera", "Morgan Lee", 
  "Casey Park", "Riley Chen", "Avery Thompson", "Quinn Martinez",
  "Sage Williams", "Drew Anderson", "Blake Foster", "Rowan Garcia"
]

const mockCompanies = [
  "Tech Innovations Inc.", "Digital Solutions", "WebTech Solutions", 
  "Creative Digital Agency", "Data Insights Corp", "StartUp Inc.",
  "Global Systems Ltd", "Future Tech Corp", "Innovative Solutions",
  "Digital Dynamics", "CloudFirst Technologies", "NextGen Software"
]

const mockDomains = ["example.com", "email.com", "tech.io", "dev.co", "work.net"]

export function generateEnhancedMockData(jobRequirements: JobRequirements, fileCount: number): Candidate[] {
  const candidates: Candidate[] = []
  
  for (let i = 0; i < Math.min(fileCount, mockNames.length); i++) {
    const name = mockNames[i]
    const firstName = name.split(' ')[0].toLowerCase()
    const lastName = name.split(' ')[1].toLowerCase()
    const domain = mockDomains[i % mockDomains.length]
    
    // Calculate realistic match score based on requirements
    const skillMatchRatio = Math.random() * 0.4 + 0.5 // 50-90% skill match
    const matchedSkillsCount = Math.floor(jobRequirements.requiredSkills.length * skillMatchRatio)
    const matchedSkills = jobRequirements.requiredSkills.slice(0, matchedSkillsCount)
    
    // Experience variance around requirement
    const expVariance = Math.floor(Math.random() * 4) - 2 // -2 to +2 years
    const experience = Math.max(0, jobRequirements.minimumExperience + expVariance)
    
    // Match score based on skill match and experience
    const baseScore = skillMatchRatio * 70 // Up to 70 points for skills
    const expScore = experience >= jobRequirements.minimumExperience ? 20 : 10 // 20 or 10 points for experience
    const randomFactor = Math.random() * 10 // Random 0-10 points
    const matchScore = Math.min(100, Math.floor(baseScore + expScore + randomFactor))
    
    candidates.push({
      id: (i + 1).toString(),
      name,
      email: `${firstName}.${lastName}@${domain}`,
      phone: `(555) ${String(Math.floor(Math.random() * 900) + 100)}-${String(Math.floor(Math.random() * 9000) + 1000)}`,
      location: ["San Francisco, CA", "Austin, TX", "New York, NY", "Chicago, IL", "Seattle, WA", "Boston, MA"][i % 6],
      currentTitle: generateRelevantTitle(jobRequirements.jobTitle, experience),
      yearsOfExperience: experience,
      educationLevel: generateEducationLevel(jobRequirements.educationLevel),
      matchScore,
      matchedSkills,
      additionalSkills: generateAdditionalSkills(matchedSkills),
      experience: generateExperience(experience, jobRequirements.jobTitle),
      aiAnalysis: generateAIAnalysis(matchScore, experience, jobRequirements.minimumExperience, skillMatchRatio)
    })
  }
  
  // Sort by match score descending
  return candidates.sort((a, b) => b.matchScore - a.matchScore)
}

function generateRelevantTitle(jobTitle: string, experience: number): string {
  const level = experience < 2 ? "Junior" : experience < 5 ? "Mid-Level" : experience < 8 ? "Senior" : "Lead"
  const baseTitle = jobTitle.replace(/(Senior|Junior|Lead|Mid-Level)\s*/i, "")
  return `${level} ${baseTitle}`
}

function generateEducationLevel(requiredLevel: string): string {
  const levels = ["High School", "Associate's", "Bachelor's", "Master's", "PhD"]
  const requiredIndex = levels.indexOf(requiredLevel)
  const variance = Math.floor(Math.random() * 3) - 1 // -1, 0, or 1
  const targetIndex = Math.max(0, Math.min(levels.length - 1, requiredIndex + variance))
  return levels[targetIndex]
}

function generateAdditionalSkills(matchedSkills: string[]): string[] {
  const commonSkills = [
    "Git", "Docker", "CI/CD", "AWS", "Azure", "GraphQL", "REST APIs",
    "Agile", "Scrum", "Testing", "Debugging", "Problem Solving"
  ]
  return commonSkills.filter(skill => !matchedSkills.includes(skill)).slice(0, 4)
}

function generateExperience(years: number, jobTitle: string): Array<{title: string, company: string, period: string, description: string}> {
  const experience = []
  let currentYear = new Date().getFullYear()
  let remainingYears = years
  
  while (remainingYears > 0 && experience.length < 3) {
    const jobYears = Math.min(remainingYears, Math.floor(Math.random() * 3) + 2)
    const startYear = currentYear - jobYears
    const endYear: string = experience.length === 0 ? "Present" : currentYear.toString()
    
    experience.push({
      title: generateRelevantTitle(jobTitle, remainingYears),
      company: mockCompanies[Math.floor(Math.random() * mockCompanies.length)],
      period: `${startYear} - ${endYear}`,
      description: generateJobDescription(jobTitle, remainingYears)
    })
    
    currentYear = startYear
    remainingYears -= jobYears
  }
  
  return experience
}

function generateJobDescription(jobTitle: string, experience: number): string {
  const descriptions = [
    "Led development of scalable applications and improved system performance.",
    "Collaborated with cross-functional teams to deliver high-quality software solutions.",
    "Designed and implemented new features while maintaining existing codebase.",
    "Mentored junior developers and contributed to technical architecture decisions.",
    "Optimized application performance and resolved complex technical challenges."
  ]
  return descriptions[Math.floor(Math.random() * descriptions.length)]
}

function generateAIAnalysis(matchScore: number, experience: number, requiredExp: number, skillRatio: number): string {
  if (matchScore >= 85) {
    return "Excellent candidate with strong technical skills and relevant experience. Well-aligned with position requirements and demonstrates leadership potential."
  } else if (matchScore >= 70) {
    return "Good technical candidate with solid experience. Skills match most requirements well. Would be a strong addition to the team."
  } else if (matchScore >= 55) {
    return "Decent candidate with some relevant experience. May need additional training in certain areas but shows potential for growth."
  } else {
    return "Entry-level candidate with basic qualifications. Would benefit from mentoring and training to meet position requirements."
  }
}