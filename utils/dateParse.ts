export default (dateStr: string | number) => {
  const date = new Date(dateStr);
  const formattedDate = date.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
  return formattedDate

}
