
export interface BannerConfig {
  name: string;
  title: string;
  skills: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  textColor: string;
  showIcons: boolean;
  activeIcons: string[];
  gradientAngle: number;
  shapeOpacity: number;
  glowIntensity: number;
}

export const INITIAL_CONFIG: BannerConfig = {
  name: 'Ghulam Mustafa',
  title: 'Professional Web & Graphic Designer',
  skills: 'HTML | CSS | UI/UX | Branding | Creative Design',
  primaryColor: '#0f172a', // Navy
  secondaryColor: '#3b0764', // Deep Purple
  accentColor: '#22d3ee', // Cyan
  textColor: '#ffffff',
  showIcons: true,
  activeIcons: ['html', 'css', 'ai', 'ps'],
  gradientAngle: 135,
  shapeOpacity: 0.15,
  glowIntensity: 0.5,
};

export const AVAILABLE_ICONS = [
  { 
    id: 'html', 
    label: 'HTML', 
    icon: 'M12 2L1 21h22L12 2zm0 3.45l8.1 14.1H3.9L12 5.45z',
    svgPath: "M1.5 0H22.5L20.5 21L12 24L3.5 21L1.5 0ZM18.5 4H5.5L6.5 15.5L12 17.5L17.5 15.5L18.5 4ZM8 8H16L15.5 12H8.5L8.7 13.5L12 14.5L15.3 13.5L15.6 11.5H17.5L17 15L12 16.5L7 15L6.5 8H8Z"
  },
  { 
    id: 'css', 
    label: 'CSS', 
    icon: 'M12 2l-5.5 16h11z',
    svgPath: "M1.5 0H22.5L20.5 21L12 24L3.5 21L1.5 0ZM18.5 4H5.5L6.5 15.5L12 17.5L17.5 15.5L18.5 4ZM8 8H16L15.8 10H8.1L8.3 12H15.6L15.3 14H8.5L8.7 15.5L12 16.5L15.3 15.5L15.6 12.5H17.5L17 17L12 18.5L7 17L6.5 8H8Z"
  },
  { 
    id: 'ai', 
    label: 'Illustrator', 
    icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z',
    svgPath: "M0 0H24V24H0V0ZM7.5 16.5L8.5 13.5H11.5L12.5 16.5H14.5L10.5 6.5H9.5L5.5 16.5H7.5ZM10 11.5L10.5 10L11 11.5H10ZM16.5 16.5V6.5H18.5V16.5H16.5ZM16.5 8.5V6.5H18.5V8.5H16.5Z"
  },
  { 
    id: 'ps', 
    label: 'Photoshop', 
    icon: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z',
    svgPath: "M0 0H24V24H0V0ZM6.5 16.5V6.5H10.5C12 6.5 13 7.5 13 9C13 10.5 12 11.5 10.5 11.5H8.5V16.5H6.5ZM8.5 10H10.5C11 10 11.5 9.8 11.5 9C11.5 8.2 11 8 10.5 8H8.5V10ZM14.5 14C14.5 15.5 15.5 16.5 17 16.5C18.5 16.5 19.5 15.5 19.5 14V13.5H17.5V14C17.5 14.5 17.2 14.8 17 14.8C16.8 14.8 16.5 14.5 16.5 14C16.5 13.5 16.8 13.2 17 13.2C18.5 13.2 19.5 12.2 19.5 11C19.5 9.5 18.5 8.5 17 8.5C15.5 8.5 14.5 9.5 14.5 11V11.5H16.5V11C16.5 10.5 16.8 10.2 17 10.2C17.2 10.2 17.5 10.5 17.5 11C17.5 11.5 17.2 11.8 17 11.8C15.5 11.8 14.5 12.8 14.5 14Z"
  },
];
