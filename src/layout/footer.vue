<template>
    <!-- FOOTER -->
    <footer id="footer">
        <div class="inner m_center">
            <div class="ftlogo img">
                <img src="../assets/img/logo.svg" alt="푸터로고">
            </div>
            <ul class="ftinfo flex fs16 lh150 fce7">
                <li>
                    <span class="fcaa fwt600">주소</span>
                    {{siteInfo.address}}
                </li>
                <li>
                    <span class="fcaa fwt600">대표전화</span>
                    우강면 행정복지센터 {{siteInfo.phone}}
                </li>
            </ul>
            <ul class="ftbot flex fs14 fcaa lh150">
                <li>
                    COPYRIGHTⓒ2025UGANG-MYEON. ALL RIGHTS RESERVED
                </li>
                <li>
                    <a @click="router.push('copyright')">저작권 정책</a>
                </li>
            </ul>
        </div>
    </footer>
</template>

<script setup>
import router from '@/router';
import { onMounted, ref } from 'vue';
import { getSiteApi } from './footerApi';
const siteInfo = ref({})
onMounted(()=>{
    getSiteApi().then((res)=>{
        if(res.list.length){
            siteInfo.value=res.list[0]
            document.title = `${res.list[0].name}`;
        }
    })
})
</script>

<style scoped>

</style>