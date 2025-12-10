<template>
    
    <!-- SUB VISUAL -->
    <SubTop
    title="주민 아카이빙"
    visual-class="visual02"
    :nav-groups="navGroups"
    />
    
    <!-- CONTENT -->
    <main id="archivingView">
        <div class="inner inn1600 m_center">
            
            <div class="contArea inn1058 m_center">
                <div class="tit hc fs36 fwtbold t_center">
                    {{data.title}}
                </div>
                <div class="date fs18 lh150 fc88 t_center">
                    {{ data.createdAt?.substring(0,10) }}
                </div>
                <div class="thumb img" v-if="data.fileUrl">
                    <img :src="data.fileUrl[0].path" alt="">
                </div>
                <div class="wrt fs18 lh150">
                    {{ data.cn }}
                </div>
                <div class="copy flex alc">
                    <img src="@/assets/img/sub/arch_con_img.png" alt="공공누리 이미지" class="copyImg">
                    <div class="txt lh150">
                        <div class="t1 fs18 fwt600">
                            제 4유형 : 출처표시 + 상업적 이용금지 + 변경금지
                        </div>
                        <div class="t2 fs16 fc33">
                            저작권 보호분야 <b>사람 주제의 이미지</b> 저작물은 공공누리 출처표시 조건에 따라 이용할 수 있습니다.
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="slideArea">
                <Swiper
                    class="archViewSlide"
                    :modules="modules"
                    :loop="true"
                    :autoplay="{ delay: 4000, disableOnInteraction: false }"
                    :slides-per-view="5"
                    :space-between="16"
                    :centered-slides="true"
                    :breakpoints="{
                        0: {
                            slidesPerView: 2.8,
                            spaceBetween: 6,
                        },
                        880: {
                            slidesPerView: 4.8,
                            spaceBetween: 16,
                        },
                    }"
                    :navigation="{
                        nextEl: '.archViewNext',
                        prevEl: '.archViewPrev',
                    }"
                >
                    <SwiperSlide class="slide img" v-for="(item,index) in dataList">
                        <img :src="item.fileUrl[0].path" alt="" />
                    </SwiperSlide>
                </Swiper>
                
                <div class="swiper-button-prev archViewPrev"></div>
                <div class="swiper-button-next archViewNext"></div>
            </div>
        
            <div class="linkBtn fs18 fwtbold lh150 t_center">
                <a @click="router.push('/woogang-archive/archive')" class="btn">목록으로</a>
            </div>
            
        </div>
    </main>

</template>

<script setup>

import SubTop from '@/components/SubTop.vue'

const navGroups = [
    {
        title: '마을소개',
        activeKey: 'village',
        items: [
            {key: 'about', label: '아카이빙 소개', to: 'vision'},
            {key: 'village', label: '마을소개', to: 'maps01'},
            {key: 'experience', label: '체험하기', to: 'sights'},
            {key: 'community', label: '커뮤니티', to: 'notice'},
            {key: 'copyright', label: '저작권 정책', to: 'copyright'},
        ],
    },
    {
        title: '주민 아카이빙',
        activeKey: 'archive',
        items: [
            {key: 'maps', label: '마을지도', to: 'maps01'},
            {key: 'history', label: '우강면 역사', to: 'history'},
            {key: 'archive', label: '주민 아카이빙', to: 'archive'},
            {key: 'video', label: '영상자료', to: 'video'},
        ],
    },
]

import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Autoplay } from 'swiper/modules'

// Swiper CSS
import 'swiper/css'
import 'swiper/css/navigation'
import { onMounted, ref } from 'vue'
import { boardDetail, getBoard } from './ArchiveApi'
import { useRoute } from 'vue-router'
import router from '@/router'

// 사용할 모듈 목록
const modules = [Navigation, Autoplay]
const route = useRoute()
const data =ref({})
const dataList = ref([])
onMounted(()=>{
    boardDetail(route.params.id).then((res)=>{
        if(res.success && res.list.length){
            data.value=res.list[0]
            fetch(`/cms/user/log-visit?path=${encodeURIComponent(router.currentRoute.value.fullPath)}&title=주민 아카이빙 - ${data.value.title}&detail=true`);
            getBoard({type:data.value.upBoardId}).then((res2)=>{
                dataList.value = res2.list.filter((el)=>{
                    return el.fileUrl && el.fileUrl.length
                })
            })
        }
    })
})

</script>