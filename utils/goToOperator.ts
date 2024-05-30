import closeApp from "./closeApp.js"
import { BASE_URL } from "./config.ts"

export default () => {
  //@ts-ignore
  const userId = window?.Telegram?.WebApp?.initDataUnsafe?.user?.id
  //@ts-ignore
    console.log(window?.Telegram?.WebApp?.initDataUnsafe)
    
    $fetch(BASE_URL + 'communication/create/', {
    method: "POST",
    body: {
      "user_id": userId
    }
  }).then(res => { closeApp()})

}
