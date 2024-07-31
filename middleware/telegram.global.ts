// middleware/telegram.ts
import { defineNuxtRouteMiddleware, useState } from '#app'
import crypto from 'crypto'
import base64url from 'base64url'
import { navigateTo } from '#imports'

export default defineNuxtRouteMiddleware((to, from) => {
  //@ts-ignore
  useState('user-id').value = JSON.parse(JSON.parse(JSON.stringify(to.hash.split('&')?.find(item => item.substring(0,5) === 'user=')?.slice(5) || '')))?.id
  // const runtimeConfig = useRuntimeConfig()
  // const tgBotToken = runtimeConfig.tgBotToken as string

  // if (!tgBotToken) {
  //   console.error('Bot token is not defined')
  //   return navigateTo('/error')
  // }

  // const tgWebAppData = to.query.tgWebAppData as string
  // if (!tgWebAppData) {
  //   return navigateTo('/error')
  // }

  // try {
  //   const decodedData = base64url.decode(tgWebAppData)
  //   const userData = JSON.parse(decodedData)

  //   const { hash, ...data } = userData
  //   const secretKey = crypto.createHash('sha256').update(tgBotToken).digest()
  //   const dataCheckString = Object.keys(data).sort().map(key => `${key}=${data[key]}`).join('\n')
  //   const hmac = crypto.createHmac('sha256', secretKey).update(dataCheckString).digest('hex')

  //   if (hmac !== hash) {
  //     console.error('Data hash does not match')
  //     return navigateTo('/error')
  //   }

  //   // Сохраняем данные пользователя в состояние
  //   const userState = useState('user')
  //   userState.value = data // Устанавливаем значение

  //   // Проверка установки состояния
  //   console.log('User state set:', userState.value)

  // } catch (e) {
  //   console.error('Invalid tgWebAppData:', e)
  //   return navigateTo('/error')
  // }
})



