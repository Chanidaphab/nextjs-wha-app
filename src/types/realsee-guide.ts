export type JourneyStep = {
  id: string;
  number: string;
  label: string;
  description: string;
  icon: React.ReactNode;
};

export type ResourceLink = {
  icon: React.ReactNode;
  label: string;
  title: string;
  description: string;
  url: string;
};

export type FAQItem = {
  question: string;
  answer: string;
  link?: string;
};
