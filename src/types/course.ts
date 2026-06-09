export type Course = {
  id: number;
  title: string;
  picture: string;
  detail: string;
};

export type CourseResponse = {
  data: Course[];
};
