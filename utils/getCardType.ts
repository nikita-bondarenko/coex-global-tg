export default (value: string) => {
  const cardTypeImg = {
    visa: '/img/svg/visa.svg',
    mc: '/img/svg/masterCard.svg',
    mir: '/img/svg/mir.svg'
  }

  const cardTypeClass = {
    visa: 'w-[43px] h-[28px]',
    mc: 'w-[43px] h-[23px]',
    mir: 'w-[43px] h-[12px]'
  }

  const firstSymbol = value[0]
  let img = '';
  let className = '';

  if (firstSymbol === '2') {
    img = cardTypeImg.mir
    className = cardTypeClass.mir
  }

  if (firstSymbol === '4') {
    img = cardTypeImg.visa
    className = cardTypeClass.visa
  }

  if (firstSymbol === '5') {
    img = cardTypeImg.mc
    className = cardTypeClass.mc
  }
  return {
    img,
    className
  }
}
