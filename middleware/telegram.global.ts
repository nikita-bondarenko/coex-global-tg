// middleware/telegram.ts
import { defineNuxtRouteMiddleware, useState } from '#app'
import crypto from 'crypto'
import base64url from 'base64url'
import { navigateTo } from '#imports'

export default defineNuxtRouteMiddleware((to, from) => {
  useState('user').value = JSON.stringify(to.hash.split('&')?.find(item => item.substring(0,5) === 'user=')?.slice(5) || '') as string
})



