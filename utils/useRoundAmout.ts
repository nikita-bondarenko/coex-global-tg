export default (amount?:number | null, symbolsAfterComma:number = 8) => {
  if (!amount) return 0
  return Math.round(amount * Math.pow(10,symbolsAfterComma))/Math.pow(10,symbolsAfterComma)
}
