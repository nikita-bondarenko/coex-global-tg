import { BASE_URL } from "./config.ts"

export default () => {
  const response = ref('no response')
  //@ts-ignore
  const userId = window.Telegram.WebApp.initDataUnsafe.user.id

  const res = $fetch(BASE_URL + 'communication/create/', {
    method: "POST",
    body: {
      "user_id": userId
    }
  }).then(res => response.value = JSON.stringify(res))
  
  return { response, userId }
}
