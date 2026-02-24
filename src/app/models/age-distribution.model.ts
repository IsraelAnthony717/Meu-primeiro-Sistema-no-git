export interface AgeGroupData {
  label: string; // Ex: "18-25 Anos"
  value2020: number;
  value2024: number;
}

export interface AgeDistribution {
  ageGroups: AgeGroupData[];
}
