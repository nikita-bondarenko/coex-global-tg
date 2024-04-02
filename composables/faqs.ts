export type Faq = {
  question: string,
  answer: string
}

const faqList: Faq[] = [
  {
    question: 'Как совершить обмен?',
    answer: 'Ответ'
  },
  {
    question: 'Какая комиссия?',
    answer: `На размер комиссии влияет загруженность блокчейн-сети, а также срочность / важность транзакции. 
      <br><br>
    Но есть и другие факторы, среди которых: Сложность скрипта.`
  }
]

export const useFaqs = () => {
  return faqList
}
