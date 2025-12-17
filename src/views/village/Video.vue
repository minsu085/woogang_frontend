<template>
    
    <!-- SUB VISUAL -->
    <SubTop
    title="영상 자료"
    visual-class="visual02"
    :nav-groups="navGroups"
    />
    
    <!-- CONTENT -->
    <main id="video">
        <div class="inner inn1600 m_center">
            
            <div class="titArea t_center">
                <div class="tit hc fs36 fwtbold">영상 자료</div>
                <div class="wrt fs18 lh150 fc33">
                    우강의 역사는 책으로 다 담을 수 없는 이야기로 가득합니다.<br class="pc_view">
                    마을과 함께 살아온 어르신들의 목소리 속에는 땅의 기억, 전쟁의 흔적, 신앙의 숨결, 그리고 일상의 작은 기쁨이 고스란히 담겨 있습니다.<br class="pc_view">
                    이곳은 <b>우강면의 이야기들이 현재를 살아가는 사람들에 의해 전해지는 공간</b>입니다.
                </div>
            </div>
            
            <div class="vdoCont">
                <div class="vdoLst vdoLstA flex alc justy_btw">
                    <div class="txtArea">
                        <div class="tit fs40 fwt500 lh130 fc33 sk">
                            오늘을 돌아보다<br>
                            — <span>미래를 준비하는 마을의 기록</span>
                        </div>
                        <div class="prof img">
                            <img src="@/assets/img/sub/video_img_1.png" alt="프로필">
                        </div>
                        <div class="name fs18 fwt600 lh150">
                            주민자치회장 이상곤
                        </div>
                        <div class="wrt fs16 fc33 lh150">
                            “우강면 마을 기록화 사업을 통해서 우강면에 사시는 분들의 삶을 되돌아보고<br>
                            그 삶 속에서 새로운것을 찾아 미래에 도움이 되는 그런 역할이 되었으면 하는 바램입니다.”
                        </div>
                    </div>
                    <div class="vdoArea">
                        <video :src="video1" :poster="poster1" controls preload="none" @play="onPlay($event)" @pause="onPause($event)" @ended="onPause($event)"></video>
                        <button type="button" class="vdoToggle" @click="togglePlayFromBtn($event)">
                            <span class="blind">재생/정지</span>
                        </button>
                    </div>
                    
                </div>
                
                <div class="vdoLst vdoLstB flex alc justy_btw">
                    <div class="vdoArea" >
                        <video :src="video2" :poster="poster2" controls preload="none" @play="onPlay($event)" @pause="onPause($event)" @ended="onPause($event)"></video>
                        <button type="button" class="vdoToggle" @click="togglePlayFromBtn($event)">
                            <span class="blind">재생/정지</span>
                        </button>
                    </div>
                    <div class="txtArea">
                        <div class="tit fs40 fwt500 lh130 fc33 sk">
                            사람이 함께한 시간<br>
                            — <span>함께 나누는 풍요의 기억</span>
                        </div>
                        <div class="prof img">
                            <img src="@/assets/img/sub/video_img_2.png" alt="프로필">
                        </div>
                        <div class="name fs18 fwt600 lh150">
                            창 1리 이장 문수일
                        </div>
                        <div class="wrt fs16 fc33 lh150">
                            “요즘에 옛날보다는 좀 많이 변했지만, 옛날과 같이<br>
                            풍요로움을 함께하면서 우리 지역이 발전했으면 하는 바람입니다.”
                        </div>
                    </div>
                </div>
                
                <div class="vdoLst vdoLstA flex alc justy_btw">
                    <div class="txtArea">
                        <div class="tit fs40 fwt500 lh130 fc33 sk">
                            삶이 익어가는 순간<br>
                            — <span>황금 들판이 주는 뿌듯함</span>
                        </div>
                        <div class="prof img">
                            <img src="@/assets/img/sub/video_img_3.png" alt="프로필">
                        </div>
                        <div class="name fs18 fwt600 lh150">
                            소반리 노인회장 백영봉
                        </div>
                        <div class="wrt fs16 fc33 lh150">
                            “가을에가서 벼 이삭 누렇게 익어가지고<br>
                            황금 들판 볼 때 그건 참 기분 좋고 뿌듯하지요.”
                        </div>
                    </div>
                    <div class="vdoArea" >
                        <video :src="video3" :poster="poster3" controls preload="none" @play="onPlay($event)" @pause="onPause($event)" @ended="onPause($event)"></video>
                        <button type="button" class="vdoToggle" @click="togglePlayFromBtn($event)">
                            <span class="blind">재생/정지</span>
                        </button>
                    </div>
                </div>
                
                <div class="vdoLst vdoLstB flex alc justy_btw">
                    <div class="vdoArea" >
                        <video :src="video4" :poster="poster4" controls preload="none" @play="onPlay($event)" @pause="onPause($event)" @ended="onPause($event)"></video>
                        <button type="button" class="vdoToggle" @click="togglePlayFromBtn($event)">
                            <span class="blind">재생/정지</span>
                        </button>
                    </div>
                    <div class="txtArea">
                        <div class="tit fs40 fwt500 lh130 fc33 sk">
                            기억 속의 학교<br>
                            — <span>학생들로 붐비던 우강초의 기억</span>
                        </div>
                        <div class="prof img">
                            <img src="@/assets/img/sub/video_img_4.png" alt="프로필">
                        </div>
                        <div class="name fs18 fwt600 lh150">
                            우강초등학교 총동창회장 김재백
                        </div>
                        <div class="wrt fs16 fc33 lh150">
                            “교실이 모자라서 오전 오후반으로 운영될때,<br>
                            운동장이 꽉 차 가지고 많은 학생들이 있었던게 기억이 나요.”
                        </div>
                    </div>
                </div>
                
                <div class="vdoLst vdoLstA flex alc justy_btw">
                    <div class="txtArea">
                        <div class="tit fs40 fwt500 lh130 fc33 sk">
                            신앙을 말하다<br>
                            — <span>내포에서 시작된 믿음의 자리</span>
                        </div>
                        <div class="profArea flex">
                            <div class="profBox">
                                <div class="prof img">
                                    <img src="@/assets/img/sub/video_img_5.png" alt="프로필">
                                </div>
                                <div class="name fs18 fwt600 lh150">
                                    세류공소 회장 안계원
                                </div>
                            </div>
                            <div class="profBox">
                                <div class="prof img">
                                    <img src="@/assets/img/sub/video_img_6.png" alt="프로필">
                                </div>
                                <div class="name fs18 fwt600 lh150">
                                    원치리 공소 회장 황진철
                                </div>
                            </div>
                        </div>                        
                        <div class="wrt fs16 fc33 lh150">
                            “솔뫼성지는 우리 신앙의 중심지라고 생각할 수 있을 것 같아요.<br>
                            여기를 내포지방에서의 못자리라고 하는데 신앙의 중심지라고 말할 수 있을 것 같습니다.”
                        </div>
                    </div>
                    <div class="vdoArea" >
                        <video :src="video5" :poster="poster5" controls preload="none" @play="onPlay($event)" @pause="onPause($event)" @ended="onPause($event)"></video>
                        <button type="button" class="vdoToggle" @click="togglePlayFromBtn($event)">
                            <span class="blind">재생/정지</span>
                        </button>
                    </div>
                </div>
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
        title: '영상자료',
        activeKey: 'video',
        items: [
        {key: 'maps', label: '마을지도', to: 'maps01'},
        {key: 'history', label: '우강면 역사', to: 'history'},
        {key: 'archive', label: '주민 아카이빙', to: 'archive'},
        {key: 'video', label: '영상자료', to: 'video'},
        ],
    },
    ]
    
    // 영상 & 포스터
    import video1 from '@/assets/img/sub/video_1.mp4'
    import poster1 from '@/assets/img/sub/video_poster_1.png'
    import video2 from '@/assets/img/sub/video_2.mp4'
    import poster2 from '@/assets/img/sub/video_poster_2.png'
    import video3 from '@/assets/img/sub/video_3.mp4'
    import poster3 from '@/assets/img/sub/video_poster_3.png'
    import video4 from '@/assets/img/sub/video_4.mp4'
    import poster4 from '@/assets/img/sub/video_poster_4.png'
    import video5 from '@/assets/img/sub/video_5.mp4'
    import poster5 from '@/assets/img/sub/video_poster_5.png'
    
    const togglePlayFromBtn = (e) => {
        const area = e.currentTarget.closest('.vdoArea')
        const video = area?.querySelector('video')
        if (!video) return
        
        if (video.paused) video.play()
        else video.pause()
    }
    
    // 재생/정지/종료 이벤트로 play 클래스 동기화 (컨트롤로 눌러도 항상 맞게)
    const onPlay = (e) => {
        const area = e.currentTarget.closest('.vdoArea')
        area?.classList.add('play')
    }
    const onPause = (e) => {
        const area = e.currentTarget.closest('.vdoArea')
        area?.classList.remove('play')
    }
</script>