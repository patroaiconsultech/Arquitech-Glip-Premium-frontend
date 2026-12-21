// Parse BRL decimal input exactly, without floating-point rounding or thousands separators.
export function budgetCents(value) {
  const s=String(value).trim();
  if(!/^\d{1,8}([,.]\d{1,2})?$/.test(s)) return null;
  const [whole,decimal=""]=s.split(/[,.]/);
  const cents=Number(whole)*100+Number(decimal.padEnd(2,"0"));
  return Number.isSafeInteger(cents)&&cents>0&&cents<=2147483647?cents:null;
}
export function formatBudget(amount,currency="BRL") {
  if(!Number.isSafeInteger(amount)||amount<0||currency!=="BRL")return "Valor indisponível";
  return new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(amount/100);
}
