
const mask = (str: string) => {
  let res = '';
  for (let i = 0; i < str.length; i++) {
    if ((i) % 4 === 0)
      res += ' ' + str[i]
    else
      res += str[i]
  }
  return res
}


export default (cardNumber: string) => {

  const end = cardNumber.slice(12)

  return '**** **** **** ' + mask(end)
}
