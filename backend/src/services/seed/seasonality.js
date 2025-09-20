export function seasonalityFactor(date){
  const m = date.getMonth()+1;
  const festive = (m===10 || m===11) ? 1.35 : 1.0;
  const weekend = [0,6].includes(date.getDay()) ? 1.1 : 1.0;
  return festive * weekend;
}
