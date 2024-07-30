import { useRuntimeConfig, defineNuxtRouteMiddleware } from '#app'
import { navigateTo } from '#imports'
import crypto from 'crypto'
import base64url from 'base64url'

export default defineNuxtRouteMiddleware((to, from) => {
  const runtimeConfig = useRuntimeConfig()
  const tgBotToken = runtimeConfig.tgBotToken as string

  if (!tgBotToken) {
    console.error('Bot token is not defined')
    return navigateTo('/error') // Пример перенаправления на страницу ошибки
  }

  const tgWebAppData = to.query.tgWebAppData as string
  if (!tgWebAppData) {
    return navigateTo('/error') // Пример перенаправления на страницу ошибки
  }

  try {
    const decodedData = base64url.decode(tgWebAppData)
    const userData = JSON.parse(decodedData)

    const { hash, ...data } = userData
    const secretKey = crypto.createHash('sha256').update(tgBotToken).digest()
    const dataCheckString = Object.keys(data).sort().map(key => `${key}=${data[key]}`).join('\n')
    const hmac = crypto.createHmac('sha256', secretKey).update(dataCheckString).digest('hex')

    if (hmac !== hash) {
      console.error('Data hash does not match')
      return navigateTo('/error') // Пример перенаправления на страницу ошибки
    }

    useState('user', () => userData)
  } catch (e) {
    console.error('Invalid tgWebAppData:', e)
    return navigateTo('/error') // Пример перенаправления на страницу ошибки
  }
})
