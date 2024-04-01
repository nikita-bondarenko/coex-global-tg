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
    path: '/call',

  },
  {
    title:'Новая заявка',
    path: '/order',
    
  },
  {
    title:'Подтвердите заявку',
    path: '/confirm',
    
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
    title:'Реферал',
    path: '/referal',
    
  },
  {
    title:'История обменов',
    path: '/story',
    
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
    path: '/given-currency',
    
  },
  {
    title:'Валюта',
    path: '/got-currency',
    
  },
  {
    title:'Подтвердите заявку',
    path: '/confirm',
    
  }
  

]

export default () => {


  return routes
}
