<template>

    <!-- SUB VISUAL -->
     <SubTop
    title="우강면 소식지"
    visual-class="visual04"
    :nav-groups="navGroups"
    />

    <!-- CONTENT -->
    <main id="newsletter">
        <div class="inner inn1600 m_center">

            <div class="titArea t_center">
                <div class="tit hc fs36 fwtbold">
                    우강면 소식지
                </div>
                <div class="wrt fs18 lh150 fc33">
                    우강면 곳곳의 다양한 소식과<br class="mo_view"> 보도자료 등을 확인해 보세요.
                </div>
            </div>

            <div id="boardTop" class="flex alc justy_btw">
                <div class="count fs16 fc33">
                    총 <b>{{ filteredPosts.length }}</b>개의 게시물이 있습니다.
                </div>
                <div class="search">
                    <input type="text" v-model="applySearch" placeholder="검색어를 입력하세요." class="ipt">
                    <button class="submitBtn"></button>
                </div>
            </div>

            <table id="boardLst">
                <thead>
                    <tr>
                        <th>번호</th>
                        <th>제목</th>
                        <th>작성자</th>
                        <th>작성일</th>
                    </tr>
                </thead>
                <tbody>
                    <tr :class="{'notc':item.topFixYn=='Y'}" v-for="(item,index) in paginatedData" :key="index">
                        <td class="num">{{item.topFixYn=='Y'?'공지':item.no}}</td>
                        <td class="subj">
                            <a @click="router.push(`news-detail/${item.boardId}`)">{{item.title}}</a>
                        </td>
                        <td class="wrt">{{ item.createdBy }}</td>
                        <td class="date">{{ item.createdAt?.substring(0,10) }}</td>
                    </tr>
                </tbody>
            </table>

            <Pagination 
                :current-page="page" 
                :total-pages="pageCount" 
                @update:currentPage="(p) => page = p" 
            />

        </div>
    </main>

</template>

<script setup>
import SubTop from '@/components/SubTop.vue'
import Pagination from '@/components/pagination.vue';
import { computed, onMounted, ref, watch } from 'vue';
import router from '@/router';
import { getBoard } from './NewsApi';
const dataList = ref([])
onMounted(()=>{
    fetchDataList()
})
const fetchDataList=async()=>{
    getBoard().then((res)=>{
        dataList.value = res.list
        dataList.value.forEach((item,index)=>{
            item.no=index+1
        })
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