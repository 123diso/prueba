export type pokemon = {
  id: number;
  name: string;
  url: string;
};

export type SearchBarProps = {
  onSearch: (id: number) => void;
};
