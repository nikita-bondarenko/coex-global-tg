import closeApp from "./closeApp.js"
import { BASE_URL } from "./config.ts"

export default () => {
  //@ts-ignore
  const userStore = useMyUserStore()
  const {userId} = storeToRefs(userStore)    
    $fetch(BASE_URL + 'communication/create/', {
    method: "POST",
    body: {
      "user_id": userId.value
    }
  }).then(res => { closeApp()})

}
