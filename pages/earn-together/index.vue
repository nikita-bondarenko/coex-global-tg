<template>
 <PageBox>
  <BlockBody>
<TextInfo>
  Список возможностей от реферальной программы:
</TextInfo>
<TextInfo>
  1 возможность<br> 2 возможность<br> 3 возможность<br> 4 возможность<br> 5 возможность<br> 6 возможность<br> 7 возможность<br> 8 возможность<br> 9 возможность
</TextInfo>
    <ButtonMain @click="startEducation" >
      Перейти к обучению
    </ButtonMain>
  </BlockBody>
 </PageBox>
</template>

<script lang="ts" setup>
const store = useMyUserStore()
const {userId} = storeToRefs(store)
const startEducation = () => {
 $fetch( `${BASE_URL}activate-referral-program/?user_id=${userId.value}`)
closeApp()
}
</script>

<style>

</style>