export interface MenuItem {
  label: string;
  route: string;
}

export interface MenuGroup {
  id: string;
  label: string;
  items: MenuItem[]
}