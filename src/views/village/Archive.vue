<template>
    
    <!-- SUB VISUAL -->
    <SubTop
    title="주민 아카이빙"
    visual-class="visual02"
    :nav-groups="navGroups"
    />
    
    <!-- CONTENT -->
    <main id="archiving">
        <div class="inner inn1600 m_center">
            
            <div class="titArea t_center">
                <div class="tit hc fs36 fwtbold">사람</div>
                <div class="wrt fs18 lh150 fc33">
                    우강의 시간은 곧 사람들의 이야기입니다. 이곳에서 태어나고, 살아가고,<br class="pc_view">
                    떠나간 이들의 웃음과 눈물이 곧 마을의 역사이자 기억이 됩니다.
                </div>
            </div>
            
            <ul class="tabArea flex justy_cnt fs18 lh150 fc33">
                <li :class="{'on':currentTab==41}" @click="currentTab=41">사람</li>
                <li :class="{'on':currentTab==42}" @click="currentTab=42">자연</li>
                <li :class="{'on':currentTab==43}" @click="currentTab=43">학교</li>
                <li :class="{'on':currentTab==44}" @click="currentTab=44">신앙과 유산</li>
                <li :class="{'on':currentTab==45}" @click="currentTab=45">삶의 리듬</li>
            </ul>
            
            <div id="boardTop" class="flex alc justy_btw">
                <div class="count fs16 fc33">
                    총 <b>{{ filteredPosts.length }}</b>개의 게시물이 있습니다.
                </div>
                <div class="search">
                    <input type="text" v-model="applySearch" placeholder="검색어를 입력하세요." class="ipt">
                    <button class="submitBtn"></button>
                </div>
            </div>
            
            <ul id="gallery" class="flex fxwrap">
                <li class="galLst" v-for="(item,index) in paginatedData" :key="index">
                    <a @click="router.push(`archive-detail/${item.boardId}`)">
                        <div class="subj">{{item.title}}</div>
                        <div class="date">{{item.createdAt.substring(0,10)}}</div>
                        <div class="thumb img" v-if="item.fileUrl">
                            <img :src="item.fileUrl[0].path" alt="">
                        </div>
                        <div class="thumb img" v-else>
                        </div>
                    </a>
                </li>
            </ul>
            
            <Pagination 
                :current-page="page" 
                :total-pages="pageCount" 
                @update:currentPage="(p) => page = p" 
            />
            
        </div>
    </main>
    
</template>

<script setup>
import Pagination from '@/components/pagination.vue';
import SubTop from '@/components/SubTop.vue'
import { computed, onMounted, ref, watch } from 'vue';
import { getBoard } from './ArchiveApi';
import router from '@/router';
import { useRoute } from 'vue-router';
const route = useRoute()
const dataList = ref([])
onMounted(()=>{
    if(route.params.id){
        currentTab.value=route.params.id
        router.push('/archive')
    }
    fetchDataList()
})
const currentTab=ref(41)
const fetchDataList=async()=>{
    getBoard({type:currentTab.value}).then((res)=>{
        dataList.value = res.list
    })
}
const applySearch = ref('');
const paginatedData = computed(() => {
  const start = (page.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredPosts.value.slice(start, end)
})
const filteredPosts = computed(() => {
    let filtered = dataList.value;
      // 검색 필터 적용
      if (applySearch.value) {
        filtered = filtered.filter(
          (item) => 
          item.title?.toLowerCase().includes(applySearch.value.toLowerCase()) ||
          item.aplcntNm?.toLowerCase().includes(applySearch.value.toLowerCase()));
      }
      return filtered;
});
const page = ref(1)
const itemsPerPage = 12
const pageCount = computed(() => {
  if(Math.ceil(dataList.value.length / itemsPerPage)==0) return 1
  return Math.ceil(dataList.value.length / itemsPerPage)
})
watch(currentTab,()=>{
    fetchDataList()
})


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

</script>
