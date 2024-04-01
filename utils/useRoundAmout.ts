export default (amount:number, symbolsAfterComma:number = 8) => {
  return Math.round(amount * Math.pow(10,symbolsAfterComma))/Math.pow(10,symbolsAfterComma)
}
