export const formatDateTime = (value: string) => {
  return new Date(value).toLocaleString();
};

export const availabilityColor = (beds: number, icu: number) => {
  if (beds <= 0 && icu <= 0) {
    return "bg-red-100 text-red-700";
  }
  if (beds < 5 || icu < 2) {
    return "bg-amber-100 text-amber-700";
  }
  return "bg-green-100 text-green-700";
};
