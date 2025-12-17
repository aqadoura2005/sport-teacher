
export interface SchoolInfo {
  schoolName: string;
  directorate: string;
  year: string;
  hostingPreferences: string[];
}

export interface Participation {
  sport: string;
  primary: boolean;
  elementary: boolean;
  secondary: boolean;
}

export interface EquipmentItem {
  name: string;
  count: string;
}

export interface Facility {
  name: string;
  status: 'legal' | 'non_legal' | 'none';
}

export interface TeacherInfo {
  id: string;
  name: string;
  qualification: string;
  dateOfAppointment: string;
  ministryId: string;
  experienceYears: string;
  federationReferee: string;
  classifiedCoach: string;
  desiredRefereeCourses: string;
  desiredCoachingCourses: string;
  homePhone: string;
  classesTaught: string;
  quota: string;
  directorateReferee: string;
  directorateCoach: string;
  notes: string;
}

export interface FullForm {
  id: string;
  timestamp: number;
  teachers: TeacherInfo[];
  schoolInfo: SchoolInfo;
  participation: Participation[];
  equipment: EquipmentItem[];
  facilities: Facility[];
}

export const FACILITIES_LIST = [
    "كرة قدم", "كرة يد", "كرة سلة", "الكرة الطائرة", "صالة رياضة", "مسرح", "ساحة اصطفاف", "كرة قدم خماسي"
];

export const SPORTS_LIST = [
    "كرة الطاولة", "الريشة الطائرة", "الضاحية", "كرة القدم", "ألعاب القوى", "الجمباز", "كرة اليد", "كرة السلة", "كرة الطائرة", "الشطرنج", "الكرة الطائرة الشاطئية", "السباحة", "خماسي كرة القدم", "سلة 3x3"
];

export const EQUIPMENT_LIST = [
    "شبك مرمى قدم", "كرة قدم", "شبك كرة طائرة", "الكرة الطائرة", "شبك كرة سلة", "كرة سلة", "طاولة تنس", "مضارب الريشة", "مراتب جمباز", "حصان حلق", "ساعة توقيت", "جلة", "رمح"
];
