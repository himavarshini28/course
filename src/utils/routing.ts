export const courseRoute = (courseId: string) => `/courses/${courseId}`
export const subtopicRoute = (
  courseId: string,
  topicIndex: number,
  subtopicIndex: number
) => `/courses/${courseId}/topics/${topicIndex}/subtopics/${subtopicIndex}`
