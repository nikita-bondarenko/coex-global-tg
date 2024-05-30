import dayjs from "dayjs"
import utc from 'dayjs/plugin/utc'

dayjs.extend(utc)

export type StoryTimeOption = {
  name:string,
  short: string,
  value: string
}

const weekAgo = dayjs().subtract(7, 'day').utc().format();

// Месяц назад
const monthAgo = dayjs().subtract(1, 'month').utc().format();

// Год назад
const yearAgo = dayjs().subtract(1, 'year').utc().format();
const allTime = dayjs().subtract(50, 'year').utc().format();


const timeOptions: StoryTimeOption[] = [
{
  name: "Все время",
  short: 'Все',
  value: allTime
},
{
  name: "Последняя неделя",
  short: 'Неделя',
  value: weekAgo

},
{
  name: "Последний месяц",
  short:'Месяц',
  value: monthAgo

},
{
  name: "Последний год",
  short:'Год',
  value: yearAgo

}
]

export default () => {
  return timeOptions
}
