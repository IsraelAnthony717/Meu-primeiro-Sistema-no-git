export interface StatisticCard {
  id: string;
  title: string;
  icon?: string; // Nome do ícone, se aplicável
  badgeValue?: string; // Ex: "↑ 12.5%"
  badgeType?: 'up' | 'down'; // Para estilização
  value: string;
  subValue?: string; // Ex: "/ 12.1M"
  subText: string; // Ex: "Habilitados"
  progressBarWidth?: string; // Ex: "69%"
  progressBarColor?: string; // Ex: "blue", "pink", "cyan"
  efficiencyText?: string; // Ex: "Eficiência Alta"
}
