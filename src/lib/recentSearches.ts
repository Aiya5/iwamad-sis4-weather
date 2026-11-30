export function addRecent(list: string[], city: string): string[] {
  const cleanCity = city.trim();
  const filtered = list.filter((c) => c.toLowerCase() !== cleanCity.toLowerCase());
  const next = [cleanCity, ...filtered];
  return next.slice(0, 5);
}
export function removeRecent(list: string[], city: string): string[] {
  return list.filter((c) => c.toLowerCase() !== city.toLowerCase());
}
