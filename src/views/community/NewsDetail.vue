<template>

    <!-- SUB VISUAL -->
    <SubTop
    title="공지사항"
    visual-class="visual04"
    :nav-groups="navGroups"
    />

    <!-- CONTENT -->
    <main id="boardView">
        <div class="inner inn1600 m_center">

            <div class="titArea flex alend justy_btw">
                <div class="tit hc fs32 fwtbold">
                    {{data.title}}
                </div>
                <div class="info flex fs16 fc88">
                    <span class="nots" v-if="data.topFixYn=='Y'">공지</span>
                    <span>{{data.createdAt?.substring(0,10)}}</span>
                    <span>관리자</span>
                </div>
            </div>

            <div class="fileArea fs16">
                <span class="opt fc33">첨부파일 :</span>
                <a style="margin-left: 16px;" v-if="data.fileUrl?.length" v-for="(item,index) in data.fileUrl" :href="item.path" download>
                    <span class="name fc88">
                        {{item.name}}
                    </span>
                </a>
                <span class="name fc88" style="margin-left: 16px;" v-else>첨부파일이 없습니다.</span>
            </div>

            <div class="contArea">
                <p class="fs18 lh150 fc33" v-html="data.cn">
                </p>
            </div>

            <div class="lstBtn fs18 lh150 fwtbold">
                <a @click="router.push('/woogang-archive/newsletter')" class="btn">목록으로</a>
            </div>

        </div>
    </main>

</template>

<script setup>
import { onMounted, ref } from 'vue'
import SubTop from '@/components/SubTop.vue'
import { boardDetail } from './NewsApi'
import { useRoute } from 'vue-router'
import router from '@/router'
const route = useRoute()
const data =ref({})
onMounted(()=>{
    boardDetail(route.params.id).then((res)=>{
        if(res.success && res.list.length){
            data.value=res.list[0]
            fetch(`/cms/user/log-visit?path=${encodeURIComponent(router.currentRoute.value.fullPath)}&title=우강면 소식지 - ${data.value.title}&detail=true`);
            
        }
    })
})
// 메뉴 정보
const navGroups = [
    {
        title: '커뮤니티',
        activeKey: 'community',
        items: [
        {key: 'about', label: '아카이빙 소개', to: 'vision'},
        {key: 'village', label: '마을소개', to: 'maps01'},
        {key: 'experience', label: '체험하기', to: 'sights'},
        {key: 'community', label: '커뮤니티', to: 'notice'},
        {key: 'copyright', label: '저작권 정책', to: 'copyright'},
        ],
    },
    {
        title: '우강면 소식지',
        activeKey: 'newsletter',
        items: [
        {key: 'notice', label: '공지사항', to: 'notice'},
        {key: 'newsletter', label: '우강면 소식지', to: 'newsletter'},
        {key: 'faq', label: 'FAQ', to: 'faq'},
        ],
    },
]
</script>