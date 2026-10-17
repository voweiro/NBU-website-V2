export type LibraryResource = { name: string; description: string; url: string; }
export type LibraryStaffMember = { name: string; role: string; qualifications: string; image: string; }
export type LibraryContent = {
  title: string; tagline: string; heroImage: string;
  history: string; vision: string; mission: string;
  email: string; address: string; catalogueUrl: string; referenceServiceUrl: string; hoursNote: string;
  values: { title: string; description: string }[];
  hours: { days: string; time: string }[];
  services: string[]; sections: string[];
  resources: LibraryResource[]; openResources: LibraryResource[];
  staff: LibraryStaffMember[];
}
export interface LibraryPageRecord { id: string; content: LibraryContent; revision: number; updatedAt: string; }
