export type Invoice = {
  id: string;
  customer_id: string;
  amount: number;
  date: string;
  status: 'pending' | 'paid';
};

export const enum ButtonType {
  Primary,
  Secondary,
  Danger,
  PrimaryExpanded,
  PrimaryOrange,
  PrimaryYellow,
  NoOutline,
}
