export type StoryTimeOption = {
  name:string,
  short: string
}

const timeOptions: StoryTimeOption[] = [
{
  name: "Все время",
  short: 'Все'
},
{
  name: "Последняя неделя",
  short: 'Неделя'
},
{
  name: "Последний месяц",
  short:'Месяц'
},
{
  name: "Последний год",
  short:'Год'
}
]

export default () => {
  return timeOptions
}
