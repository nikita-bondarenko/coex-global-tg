import { defineNuxtRouteMiddleware, useState } from '#app'
import crypto from 'crypto'
import base64url from 'base64url'
import { navigateTo } from '#imports'

export default defineNuxtRouteMiddleware((to, from) => {
    const runtimeConfig = useRuntimeConfig()
    const tgBotToken = runtimeConfig.tgBotToken as string

    if (!tgBotToken) {
        console.error('Bot token is not defined')
        return navigateTo('/error')
    }

    const tgWebAppData = to.query.tgWebAppData as string
    console.log('tgWebAppData', tgWebAppData)
    if (!tgWebAppData) {
        return navigateTo('/error')
    }

    try {
        const decodedData = base64url.decode(tgWebAppData)
        const userData = JSON.parse(decodedData)
        console.log('middleware userData', userData)
        const { hash, ...data } = userData
        const secretKey = crypto.createHash('sha256').update(tgBotToken).digest()
        const dataCheckString = Object.keys(data).sort().map(key => `${key}=${data[key]}`).join('\n')
        const hmac = crypto.createHmac('sha256', secretKey).update(dataCheckString).digest('hex')

        if (hmac !== hash) {
            console.error('Data hash does not match')
            return navigateTo('/error')
        }

        // Сохраняем данные пользователя в состояние
        useState('user').value = data // Устанавливаем значение

    } catch (e) {
        console.error('Invalid tgWebAppData:', e)
        return navigateTo('/error')
    }
})
