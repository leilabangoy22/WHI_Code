export type ProjectCategory = 'living' | 'details';
export type ProjectFilter = 'all' | ProjectCategory;

export interface Project {
  image: string;
  title: string;
  category: ProjectCategory;
  label: string;
}

const LIVING = 'LIVING SPACES';
const DETAILS = 'RENOVATION PROJECTS';

export const PROJECTS: Project[] = [
  { image: 'assets/whi-pic1.png', title: 'Fireplace Feature', category: 'details', label: DETAILS },
  { image: 'assets/whi-pic2.png', title: 'Open Living Area', category: 'living', label: LIVING },
  { image: 'assets/whi-pic3.png', title: 'Home Theatre', category: 'living', label: LIVING },
  { image: 'assets/whi-pic4.png', title: 'Archway Renovation', category: 'details', label: DETAILS },
  { image: 'assets/whi-pic5.png', title: 'Dining & Lounge', category: 'living', label: LIVING },
  { image: 'assets/whi-pic6.png', title: 'Bright Interior', category: 'living', label: LIVING },
  { image: 'assets/whi-pic7.png', title: 'Framing & Structure', category: 'details', label: DETAILS },
  { image: 'assets/whi-pic8.png', title: 'Living Room Renovation', category: 'living', label: LIVING },
  { image: 'assets/whi-pic9.png', title: 'Floor Preparation', category: 'details', label: DETAILS },
  { image: 'assets/whi-pic10.png', title: 'Custom Bar Area', category: 'living', label: LIVING },
  { image: 'assets/whi-pic11.png', title: 'Structural Support', category: 'details', label: DETAILS },
  { image: 'assets/whi-pic12.png', title: 'Theatre & Bar Lounge', category: 'living', label: LIVING },
  { image: 'assets/whi-pic13.png', title: 'Kitchen Area', category: 'living', label: LIVING },
  { image: 'assets/whi-pic14.png', title: 'Living Room', category: 'living', label: LIVING },
  { image: 'assets/whi-pic15.png', title: 'Bathroom Renovation', category: 'details', label: DETAILS },
];
