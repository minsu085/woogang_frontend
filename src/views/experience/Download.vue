<template>

<!-- SUB VISUAL -->
    <SubTop
    title="다운로드"
    visual-class="visual03"
    :nav-groups="navGroups"
    />

<!-- CONTENT -->
<main id="download">
    <div class="inner inn1600 m_center">

        <div class="titArea t_center">
            <div class="tit hc fs36 fwtbold">다운로드</div>
            <div class="wrt fs18 lh150 fc33">
                우강면의 이야기와 흔적을 담은 자료실입니다.<br>
                연구와 교육, 그리고 기억의 공유를 위해 필요한 자료를 다운로드할 수 있습니다.
            </div>
        </div>

        <div id="boardTop" class="flex alc justy_btw">
            <div class="count fs16 fc33">
                총 <b>{{ filteredPosts.length }}</b>개의 게시물이 있습니다.
            </div>
            <div class="search">
                <input type="text" name="" value="" placeholder="검색어를 입력하세요." class="ipt">
                <button class="submitBtn"></button>
            </div>
        </div>

        <ul class="downLst">
            <li class="lst flex alc justy_btw" v-for="(item,index) in paginatedData" :key="index">
                <div class="txtArea">
                    <div class="subj fs20 lh150">{{item.title}}</div>
                    <div class="info fs16 fc88 lh150">
                        <span class="cate">문서</span>
                        <span class="date">{{item.createdAt.substring(0,10)}}</span>
                    </div>
                </div>
                <a download :href="item.fileUrl[0].path" class="downBtn fs18 fwtbold lh150">다운로드</a>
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
import router from '@/router';
import { getBoard } from './DownloadApi';
const dataList = ref([])
onMounted(()=>{
    fetchDataList()
})
const fetchDataList=async()=>{
    getBoard().then((res)=>{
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
const navGroups = [
    {
        title: '체험하기',
        activeKey: 'experience',
        items: [
            {key: 'about', label: '아카이빙 소개', to: 'vision'},
            {key: 'village', label: '마을소개', to: 'maps01'},
            {key: 'experience', label: '체험하기', to: 'sights'},
            {key: 'community', label: '커뮤니티', to: 'notice'},
            {key: 'copyright', label: '저작권 정책', to: 'copyright'},
        ],
    },
    {
        title: '다운로드',
        activeKey: 'download',
        items: [
            {key: 'sights', label: '기록 속 명소', to: 'sights'},
            {key: 'download', label: '다운로드', to: 'download'},
        ],
    },
]

</script>