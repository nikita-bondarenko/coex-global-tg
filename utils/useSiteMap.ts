type Route = {
  path: string,
  title?: string
}

const routes: Route[] = [
  {
    path: '/',
  },
  {
    title:'Оператор',
    path: '/operator',

  },
  {
    title:'Новая заявка',
    path: '/order',
    
  },
  {
    title:'Подтвердите заявку',
    path: '/order/confirm',
    
  },
  {
    title:'FAQ',
    path: '/faq',
    
  },
  {
    title:'Наши курсы',
    path: '/rates',
    
  },
  {
    title:'История обменов',
    path: '/story',
    
  },
  {
    title:'Валюта',
    path: '/story/currency',
    
  },
  {
    title:'Время',
    path: '/story/time',
    
  },
  {
    title:'Страна',
    path: '/country',
    
  },
  {
    title:'Город',
    path: '/city',
    
  },
  {
    title:'Валюта',
    path: '/order/currency/given',
    
  },
  {
    title:'Валюта',
    path: '/order/currency/got',
    
  },
  {
    title:'Подтвердите заявку',
    path: '/order/confirm',
    
  },
  {
    title:'Реферальная программа',
    path: '/referral-program',
    
  },
  {
    title:'Вывод средств',
    path: '/referral-program/withdrawal',
  },
  {
    title:'Сеть',
    path: '/referral-program/withdrawal/network',
  },
  {
    title:'Мои кошельки',
    path: '/referral-program/withdrawal/wallet',
  },
  {
    title:'Зарабатывай вместе с COEX',
    path: '/earn-together',
  },
  
]

export default () => {


  return routes
}
