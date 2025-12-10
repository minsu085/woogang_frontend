<template>
    <header id="header" class="abs w100 top0">
        <!-- pcHeader -->
        <div class="pcHeader pc_view">
            <div class="inner inn1600 m_center flex alc justy_btw">
                <h1 class="logo">
                    <router-link to="dashboard">
                        <img src="@/assets/img/logo.svg" alt="우강면 아카이빙 로고" />
                    </router-link>
                </h1>
                
                <ul class="gnb flex fs20 fcf5">
                    <li v-for="(item, index) in gnb" :key="item.key" class="lst" :class="{ on: isActiveTop(item) }" @mouseenter="hoverIndex = index" @mouseleave="hoverIndex = null">
                        <!-- 상단 1depth -->
                        <router-link class="top-link" :to="item.to">
                            {{ item.label }}
                        </router-link>
                        
                        <!-- PC 서브메뉴: hover 되었을 때만 보이게 -->
                        <transition name="lnb-slide">
                            <ul v-if="item.children && item.children.length" class="lnb abs fs18 fc66 lh150" v-show="hoverIndex === index" >
                                <li v-for="child in item.children" :key="child.key" class="lnbLst">
                                    <router-link v-if="child.to" :to="child.to">
                                        {{ child.label }}
                                    </router-link>
                                    <span v-else>
                                        {{ child.label }}
                                    </span>
                                </li>
                            </ul>
                        </transition>                        
                    </li>
                </ul>
            </div>
        </div>
        
        <!-- moHeader -->
        <div class="moHeader mo_view">
            <div class="moHead flex alc justy_btw m_center" :class="{ act: isScrolled, on: isMenuOpen }" >
                <h1 class="logo">
                    <router-link to="/" class="img">
                        <img src="@/assets/img/logo.svg" alt="우강면 아카이빙 로고" />
                    </router-link>
                </h1>
                <button class="menuBtn img" type="button" @click="toggleMenu">
                    <img :src="menuIcon" alt="메뉴 버튼" />
                </button>
            </div>
            
            <div class="menuArea" :class="{ on: isMenuOpen }">
                <ul class="moGnb">
                    <li v-for="(item, index) in gnb" :key="item.key" class="gnbLst" :class="{ on: openIndex === index }" >
                        <!-- 모바일 1depth -->
                        <div class="tit flex alc justy_btw" @click="toggleSection(index)">
                            <span class="txt fs20 lh150 fc33">
                                {{ item.label }}
                            </span>
                            <span class="arr" :class="{ on: openIndex === index }"></span>
                        </div>
                    
                        <!-- 모바일 서브메뉴 -->
                        <transition name="lnb-slide">
                            <ul v-if="item.children && item.children.length" class="lnb fs18 fc66" v-show="openIndex === index" >
                                <li v-for="child in item.children" :key="child.key" >
                                    <router-link v-if="child.to" :to="child.to" @click="closeMenu" >
                                        {{ child.label }}
                                    </router-link>
                                    <span v-else>
                                        {{ child.label }}
                                    </span>
                                </li>
                            </ul>
                        </transition>
                     </li>
                </ul>
            </div>
        </div>
    </header>
</template>


<script setup>
    import { ref, computed, onMounted, onUnmounted } from 'vue';
    import { useRoute } from 'vue-router';
    
    const route = useRoute();
    
    const gnb = [
    {
        key: 'about',
        label: '아카이빙 소개',
        to: { name: 'vision' }, 
        routeNames: ['vision', 'people', 'direction'],
        children: [
        { key: 'vision', label: '비전 및 목표', to: { name: 'vision' } },
        { key: 'people', label: '함께하는 사람들', to: { name: 'people' } },
        { key: 'direction', label: '오시는 길', to: { name: 'direction' } },
        ],
    },
    {
        key: 'village',
        label: '마을소개',
        to: { name: 'maps01' },
        routeNames: ['maps01', 'maps02', 'maps03', 'history', 'archive', 'archiveDetail', 'video'],
        children: [
        { key: 'maps', label: '마을 지도', to: { name: 'maps01' } }, 
        { key: 'history', label: '우강면 역사', to: { name: 'history' } },
        { key: 'archive', label: '주민 아카이빙', to: { name: 'archive' } },
        { key: 'video', label: '영상 자료', to: { name: 'video' } },
        ],
    },
    {
        key: 'experience',
        label: '체험하기',
        to: { name: 'sights' },
        routeNames: ['sights', 'download'],
        children: [
        { key: 'sights', label: '기록 속 명소', to: { name: 'sights' } },
        { key: 'download', label: '다운로드', to: { name: 'download' } },
        ],
    },
    {
        key: 'community',
        label: '커뮤니티',
        to: { name: 'notice' },
        routeNames: ['notice', 'boardDetail', 'newsletter', 'faq'],
        children: [
        { key: 'notice', label: '공지사항', to: { name: 'notice' } },
        { key: 'newsletter', label: '우강면 소식지', to: { name: 'newsletter' } },
        { key: 'faq', label: 'FAQ', to: { name: 'faq' } },
        ],
    },
    ];
    
    // PC 서브메뉴 hover 관리 (jQuery의 mouseover / mouseleave 대응)
    const hoverIndex = ref(null);
    
    // 모바일 메뉴 열림 여부
    const isMenuOpen = ref(false);
    // 모바일 아코디언: 어떤 gnb가 열려있는지
    const openIndex = ref(null);
    
    // 스크롤에 따라 .moHead에 act 클래스
    const isScrolled = ref(false);
    
    const handleScroll = () => {
        isScrolled.value = window.scrollY >= 50;
    };
    
    onMounted(() => {
        handleScroll();
        window.addEventListener('scroll', handleScroll);
    });
    
    onUnmounted(() => {
        window.removeEventListener('scroll', handleScroll);
    });
    
    // 모바일 메뉴 버튼 클릭
    const toggleMenu = () => {
        isMenuOpen.value = !isMenuOpen.value;
        
        // 메뉴 닫힐 때는 아코디언도 초기화
        if (!isMenuOpen.value) {
            openIndex.value = null;
        }
    };
    
    const closeMenu = () => {
        isMenuOpen.value = false;
        openIndex.value = null;
    };
    
    const toggleSection = (index) => {
        openIndex.value = openIndex.value === index ? null : index;
    };
    
    const menuIcon = computed(() =>
    isMenuOpen.value
    ? new URL('@/assets/img/close_btn.svg', import.meta.url).href
    : new URL('@/assets/img/ham_btn.svg', import.meta.url).href
    );
    
    const isActiveTop = (item) => {
        if (route.name && item.routeNames?.includes(route.name)) return true;
        return false;
    };
</script>


<style scoped>
.lnb-slide-enter-active,
.lnb-slide-leave-active {
    transition: max-height 0.25s ease, opacity 0.25s ease;
}

.lnb-slide-enter-from,
.lnb-slide-leave-to {
    max-height: 0;
    opacity: 0;
}

.lnb-slide-enter-to,
.lnb-slide-leave-from {
    max-height: 300px; /* 충분히 큰 값으로 설정 */
    opacity: 1;
} 
</style>
