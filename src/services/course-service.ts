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
  return response.json();
}
