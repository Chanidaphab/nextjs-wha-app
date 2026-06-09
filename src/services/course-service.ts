export type Course = {
  id: number;
  title: string;
  picture: string;
  detail: string;
};

export type CourseResponse = {
  data: Course[];
};

export async function getCourses(): Promise<CourseResponse> {
  const response = await fetch('https://api.codingthailand.com/api/course');
  if (!response.ok) throw new Error(`Failed to fetch courses: ${response.status}`);
  return response.json();
}
