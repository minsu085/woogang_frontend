<template>
    <div id="pop">
        <div class="popBox" 
            style="border:solid 2px #444444;" 
            v-for="(item,index) in visiblePopups" 
            :key="index" 
            :style="`left:${item.left}px;top:${item.top}px`" 
            v-show="!item?.close">
            <a :href="item.link" class="imgArea" >
                <img :src="item.fileUrl[0]?.path" alt="">
            </a>
            <div class="txtArea">
                <button class="popBtn endBtn" style="background-color: #444444;" @click="closeForToday(item)">하루동안 보지 않기</button>
                <button class="popBtn closeBtn" style="background-color: #444444;" @click="closePopup(item)">닫기</button>
            </div>
        </div>
    </div>
    <div id="main">
        
        <div class="s1">
            <div class="bannerSwiper" ref="bannerSwiperRef">
                <div class="swiper-wrapper">
                    <div class="swiper-slide">
                        <div class="img pc_view">
                            <img src="@/assets/img/main/s1_slide_1.jpg" alt="">
                        </div>
                        <div class="img mo_view">
                            <img src="@/assets/img/main/s1_slide_1_mo.jpg" alt="">
                        </div>
                    </div>
                    <div class="swiper-slide">
                        <div class="img pc_view">
                            <img src="@/assets/img/main/s1_slide_1.jpg" alt="">
                        </div>
                        <div class="img mo_view">
                            <img src="@/assets/img/main/s1_slide_1_mo.jpg" alt="">
                        </div>
                    </div>
                    <div class="swiper-slide">
                        <div class="img pc_view">
                            <img src="@/assets/img/main/s1_slide_1.jpg" alt="">
                        </div>
                        <div class="img mo_view">
                            <img src="@/assets/img/main/s1_slide_1_mo.jpg" alt="">
                        </div>
                    </div>
                </div>
                <div class="swiper-pagination banPg"></div>
            </div>
            <div class="txtArea abs w100 t_center w_center fcf">
                <div class="subt hc fs18 fwt300">
                    Ugang-myeon Digital Archiving
                </div>
                <div class="tit hc fs60 fwtbold">
                    우강의 기억,<br class="mo_view"> 우리 모두의 이야기
                </div>
                <div class="prg fs24">
                    사람·자연·신앙이 빚어낸 <b>우강의 자료와 기록을 한곳에</b>
                </div>
            </div>
            <div class="botArea abs w100 bottom0">
                <div class="img pc_view">
                    <img src="@/assets/img/main/s1_bot.png" alt="">
                </div>
                <div class="img mo_view">
                    <img src="@/assets/img/main/s1_bot_mo.png" alt="">
                </div>
            </div>
        </div>
        
        <div class="s2" ref="s2SectionRef">
            <div class="inner flex alc">
                <!-- 정보 영역 -->
                <div class="infoPanel">
                    <div class="titArea pc_view">
                        <div class="tit hc fs40 fwtbold">
                            <span class="fco">마을 따라</span> 걷는 우강
                        </div>
                        <div class="wrt fs20 fc33">
                            지도를 클릭해 마을을 따라 우강면을 만나보세요.
                        </div>
                    </div>
                    
                    <div class="infoArea">
                        <!-- infoBox 1 -->
                        <div class="infoBox infoBox1 act">
                            <div class="vlgSwiper">
                                <div class="swiper-wrapper">
                                    <div class="swiper-slide slide slide_1_1">
                                        <div class="vlgImg img">
                                            <img src="@/assets/img/main/s2_box_img_1.jpg" alt="">
                                        </div>
                                        <div class="vlgTit fs24 fwtbold hc">
                                            송산리
                                        </div>
                                        <div class="vlgWrt fs18 fc66 lh150">
                                            350년 전 공씨가 갯뚝을 막아 개척한 전통 농업 마을로, 집들이 모여 있는 괴촌 구조가 특징인 곳입니다.
                                        </div>
                                    </div>
                                    <div class="swiper-slide slide slide_1_2">
                                        <div class="vlgImg img">
                                            <img src="@/assets/img/main/s2_box_img_1.jpg" alt="">
                                        </div>
                                        <div class="vlgTit fs24 fwtbold hc">
                                            원치리
                                        </div>
                                        <div class="vlgWrt fs18 fc66 lh150">
                                            350년 전 공씨가 갯뚝을 막아 개척한 전통 농업 마을로, 집들이 모여 있는 괴촌 구조가 특징인 곳입니다.
                                        </div>
                                    </div>
                                    <div class="swiper-slide slide slide_1_3">
                                        <div class="vlgImg img">
                                            <img src="@/assets/img/main/s2_box_img_1.jpg" alt="">
                                        </div>
                                        <div class="vlgTit fs24 fwtbold hc">
                                            신촌리
                                        </div>
                                        <div class="vlgWrt fs18 fc66 lh150">
                                            350년 전 공씨가 갯뚝을 막아 개척한 전통 농업 마을로, 집들이 모여 있는 괴촌 구조가 특징인 곳입니다.
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="swiper-button-prev vlgPrev"></div>
                            <div class="swiper-button-next vlgNext"></div>
                        </div>
                        
                        <!-- infoBox 2 -->
                        <div class="infoBox infoBox2">
                            <div class="vlgSwiper">
                                <div class="swiper-wrapper">
                                    <div class="swiper-slide slide slide_2_1">
                                        <div class="vlgImg img">
                                            <img src="@/assets/img/main/s2_box_img_1.jpg" alt="">
                                        </div>
                                        <div class="vlgTit fs24 fwtbold hc">
                                            공포리
                                        </div>
                                        <div class="vlgWrt fs18 fc66 lh150">
                                            350년 전 공씨가 갯뚝을 막아 개척한 전통 농업 마을로, 집들이 모여 있는 괴촌 구조가 특징인 곳입니다.
                                        </div>
                                    </div>
                                    <div class="swiper-slide slide slide_2_2">
                                        <div class="vlgImg img">
                                            <img src="@/assets/img/main/s2_box_img_1.jpg" alt="">
                                        </div>
                                        <div class="vlgTit fs24 fwtbold hc">
                                            소반리
                                        </div>
                                        <div class="vlgWrt fs18 fc66 lh150">
                                            350년 전 공씨가 갯뚝을 막아 개척한 전통 농업 마을로, 집들이 모여 있는 괴촌 구조가 특징인 곳입니다.
                                        </div>
                                    </div>
                                    <div class="swiper-slide slide slide_2_3">
                                        <div class="vlgImg img">
                                            <img src="@/assets/img/main/s2_box_img_1.jpg" alt="">
                                        </div>
                                        <div class="vlgTit fs24 fwtbold hc">
                                            성원리
                                        </div>
                                        <div class="vlgWrt fs18 fc66 lh150">
                                            350년 전 공씨가 갯뚝을 막아 개척한 전통 농업 마을로, 집들이 모여 있는 괴촌 구조가 특징인 곳입니다.
                                        </div>
                                    </div>
                                    <div class="swiper-slide slide slide_2_4">
                                        <div class="vlgImg img">
                                            <img src="@/assets/img/main/s2_box_img_1.jpg" alt="">
                                        </div>
                                        <div class="vlgTit fs24 fwtbold hc">
                                            세류리
                                        </div>
                                        <div class="vlgWrt fs18 fc66 lh150">
                                            350년 전 공씨가 갯뚝을 막아 개척한 전통 농업 마을로, 집들이 모여 있는 괴촌 구조가 특징인 곳입니다.
                                        </div>
                                    </div>
                                    <div class="swiper-slide slide slide_2_5">
                                        <div class="vlgImg img">
                                            <img src="@/assets/img/main/s2_box_img_1.jpg" alt="">
                                        </div>
                                        <div class="vlgTit fs24 fwtbold hc">
                                            창리
                                        </div>
                                        <div class="vlgWrt fs18 fc66 lh150">
                                            350년 전 공씨가 갯뚝을 막아 개척한 전통 농업 마을로, 집들이 모여 있는 괴촌 구조가 특징인 곳입니다.
                                        </div>
                                    </div>
                                    <div class="swiper-slide slide slide_2_6">
                                        <div class="vlgImg img">
                                            <img src="@/assets/img/main/s2_box_img_1.jpg" alt="">
                                        </div>
                                        <div class="vlgTit fs24 fwtbold hc">
                                            내경리
                                        </div>
                                        <div class="vlgWrt fs18 fc66 lh150">
                                            350년 전 공씨가 갯뚝을 막아 개척한 전통 농업 마을로, 집들이 모여 있는 괴촌 구조가 특징인 곳입니다.
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="swiper-button-prev vlgPrev"></div>
                            <div class="swiper-button-next vlgNext"></div>
                        </div>
                        
                        <!-- infoBox 3 -->
                        <div class="infoBox infoBox3">
                            <div class="vlgSwiper">
                                <div class="swiper-wrapper">
                                    <div class="swiper-slide slide slide_3_1">
                                        <div class="vlgImg img">
                                            <img src="@/assets/img/main/s2_box_img_1.jpg" alt="">
                                        </div>
                                        <div class="vlgTit fs24 fwtbold hc">
                                            강문리
                                        </div>
                                        <div class="vlgWrt fs18 fc66 lh150">
                                            350년 전 공씨가 갯뚝을 막아 개척한 전통 농업 마을로, 집들이 모여 있는 괴촌 구조가 특징인 곳입니다.
                                        </div>
                                    </div>
                                    <div class="swiper-slide slide slide_3_2">
                                        <div class="vlgImg img">
                                            <img src="@/assets/img/main/s2_box_img_1.jpg" alt="">
                                        </div>
                                        <div class="vlgTit fs24 fwtbold hc">
                                            대포리
                                        </div>
                                        <div class="vlgWrt fs18 fc66 lh150">
                                            350년 전 공씨가 갯뚝을 막아 개척한 전통 농업 마을로, 집들이 모여 있는 괴촌 구조가 특징인 곳입니다.
                                        </div>
                                    </div>
                                    <div class="swiper-slide slide slide_3_3">
                                        <div class="vlgImg img">
                                            <img src="@/assets/img/main/s2_box_img_1.jpg" alt="">
                                        </div>
                                        <div class="vlgTit fs24 fwtbold hc">
                                            부장리
                                        </div>
                                        <div class="vlgWrt fs18 fc66 lh150">
                                            350년 전 공씨가 갯뚝을 막아 개척한 전통 농업 마을로, 집들이 모여 있는 괴촌 구조가 특징인 곳입니다.
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="swiper-button-prev vlgPrev"></div>
                            <div class="swiper-button-next vlgNext"></div>
                        </div>
                    </div>
                    
                    <!-- 탭 영역 -->
                    <ul class="tabArea flex">
                        <li class="tab tab01 fc88 lh150 on">
                            <div class="tit fs18 fwt600 fc88">
                                역사와<br>이야기를 따라
                            </div>
                            <div class="subt fs16">
                                역사적<br class="mo_view"> 마을
                            </div>
                        </li>
                        <li class="tab tab02 fc88 lh150">
                            <div class="tit fs18 fwt600 fc88">
                                평야와<br>구릉을 따라
                            </div>
                            <div class="subt fs16">
                                농업<br class="mo_view"> 마을
                            </div>
                        </li>
                        <li class="tab tab03 fc88 lh150">
                            <div class="tit fs18 fwt600 fc88">
                                강과 바다,<br>물길을 따라
                            </div>
                            <div class="subt fs16">
                                포구와<br class="mo_view"> 연결된 마을
                            </div>
                        </li>
                    </ul>
                </div>
                
                <!-- 지도 영역 -->
                <div class="mapPanel">
                    <div class="moTitArea mo_view t_center">
                        <div class="tit hc fs32 fwtbold">
                            <span class="fco">마을 따라</span> 걷는 우강
                        </div>
                        <div class="wrt fs16 fc33">
                            지도를 클릭해 마을을 따라 우강면을 만나보세요.
                        </div>
                    </div>
                    <div class="mapArea mapArea1 act">
                        <div class="map map_1_1 img on">
                            <img src="@/assets/img/main/s2_map_1_1.png" alt="" class="pc">
                            <img src="@/assets/img/main/s2_map_1_1_mo.png" alt="" class="mo">
                        </div>
                        <div class="map map_1_2 img">
                            <img src="@/assets/img/main/s2_map_1_2.png" alt="" class="pc">
                            <img src="@/assets/img/main/s2_map_1_2_mo.png" alt="" class="mo">
                        </div>
                        <div class="map map_1_3 img">
                            <img src="@/assets/img/main/s2_map_1_3.png" alt="" class="pc">
                            <img src="@/assets/img/main/s2_map_1_3_mo.png" alt="" class="mo">
                        </div>
                    </div>
                    <div class="mapArea mapArea2">
                        <div class="map map_2_1 img">
                            <img src="@/assets/img/main/s2_map_2_1.png" alt="" class="pc">
                            <img src="@/assets/img/main/s2_map_2_1_mo.png" alt="" class="mo">
                        </div>
                        <div class="map map_2_2 img">
                            <img src="@/assets/img/main/s2_map_2_2.png" alt="" class="pc">
                            <img src="@/assets/img/main/s2_map_2_2_mo.png" alt="" class="mo">
                        </div>
                        <div class="map map_2_3 img">
                            <img src="@/assets/img/main/s2_map_2_3.png" alt="" class="pc">
                            <img src="@/assets/img/main/s2_map_2_3_mo.png" alt="" class="mo">
                        </div>
                        <div class="map map_2_4 img">
                            <img src="@/assets/img/main/s2_map_2_4.png" alt="" class="pc">
                            <img src="@/assets/img/main/s2_map_2_4_mo.png" alt="" class="mo">
                        </div>
                        <div class="map map_2_5 img">
                            <img src="@/assets/img/main/s2_map_2_5.png" alt="" class="pc">
                            <img src="@/assets/img/main/s2_map_2_5_mo.png" alt="" class="mo">
                        </div>
                        <div class="map map_2_6 img">
                            <img src="@/assets/img/main/s2_map_2_6.png" alt="" class="pc">
                            <img src="@/assets/img/main/s2_map_2_6_mo.png" alt="" class="mo">
                        </div>
                    </div>
                    <div class="mapArea mapArea3">
                        <div class="map map_3_1 img">
                            <img src="@/assets/img/main/s2_map_3_1.png" alt="" class="pc">
                            <img src="@/assets/img/main/s2_map_3_1_mo.png" alt="" class="mo">
                        </div>
                        <div class="map map_3_2 img">
                            <img src="@/assets/img/main/s2_map_3_2.png" alt="" class="pc">
                            <img src="@/assets/img/main/s2_map_3_2_mo.png" alt="" class="mo">
                        </div>
                        <div class="map map_3_3 img">
                            <img src="@/assets/img/main/s2_map_3_3.png" alt="" class="pc">
                            <img src="@/assets/img/main/s2_map_3_3_mo.png" alt="" class="mo">
                        </div>
                    </div>
                </div>

            </div>
        </div>

        <div class="s3" ref="s3SectionRef">
            <div class="bgArea">
                <div class="bg pc_view img">
                    <img src="@/assets/img/main/s3_bg.jpg" alt="">
                </div>
                <div class="bg mo_view img">
                    <img src="@/assets/img/main/s3_bg_mo.jpg" alt="">
                </div>
                <div class="ill ill01 abs img">
                    <img src="@/assets/img/main/s3_ill_1.png" alt="">
                </div>
                <div class="ill ill02 abs img">
                    <img src="@/assets/img/main/s3_ill_2.png" alt="">
                </div>
            </div>
            <div class="content w100 inn1600 flex justy_btw abs x_center">
                <div class="titArea">
                    <div class="tit hc fs40 fwtbold">
                        <span class="fcb">테마별 우강</span> 아카이빙
                    </div>
                    <div class="wrt fs20 fc33">
                        테마별 우강면의 기록을 만나보세요.
                    </div>
                </div>
                <div class="lstBox flex">
                    <ul class="lstArea flex column">
                        <li class="lst" >
                            <div class="img">
                                <img src="@/assets/img/main/s3_img_1.jpg" alt="">
                            </div>
                            <div class="txt abs w100">
                                <div class="tit hc fs24 fwtbold fcf">
                                    사람
                                </div>
                                <div class="wrt fs16 lh150 fce7">
                                    우강의 시간은 곧<br class="mo_view"> 사람들의 이야기.
                                </div>
                                <div class="more">
                                    <a @click="router.push('archive/41')" class="moreIn">
                                        자세히보기 <img src="@/assets/img/main/s3_arr.svg" alt="">
                                    </a>
                                </div>
                            </div>
                            <div class="tag hc fs14 fwtbold fcf abs w100">
                                human
                            </div>
                        </li>
                        <li class="lst">
                            <div class="img">
                                <img src="@/assets/img/main/s3_img_3.jpg" alt="">
                            </div>
                            <div class="txt abs w100">
                                <div class="tit hc fs24 fwtbold fcf">
                                    학교
                                </div>
                                <div class="wrt fs16 lh150 fce7">
                                    우강의 미래를 길러낸<br class="mo_view"> 배움의 터전
                                </div>
                                <div class="more">
                                    <a  @click="router.push('archive/43')" class="moreIn">
                                        자세히보기 <img src="@/assets/img/main/s3_arr.svg" alt="">
                                    </a>
                                </div>
                            </div>
                            <div class="tag hc fs14 fwtbold fcf abs w100">
                                school
                            </div>
                        </li>
                        <li class="lst">
                            <div class="img">
                                <img src="@/assets/img/main/s3_img_5.jpg" alt="">
                            </div>
                            <div class="txt abs w100">
                                <div class="tit hc fs24 fwtbold fcf">
                                    삶의 리듬
                                </div>
                                <div class="wrt fs16 lh150 fce7">
                                    일상에 스며든<br class="mo_view"> 우강의 숨결
                                </div>
                                <div class="more">
                                    <a  @click="router.push('archive/45')" class="moreIn">
                                        자세히보기 <img src="@/assets/img/main/s3_arr.svg" alt="">
                                    </a>
                                </div>
                            </div>
                            <div class="tag hc fs14 fwtbold fcf abs w100">
                                rhythm of life
                            </div>
                        </li>
                    </ul>
                    <ul class="lstArea flex column">
                        <li class="lst">
                            <div class="img">
                                <img src="@/assets/img/main/s3_img_2.jpg" alt="">
                            </div>
                            <div class="txt abs w100">
                                <div class="tit hc fs24 fwtbold fcf">
                                    자연
                                </div>
                                <div class="wrt fs16 lh150 fce7">
                                    우강의 삶을 지켜온<br class="mo_view"> 조용한 주인공.
                                </div>
                                <div class="more">
                                    <a  @click="router.push('archive/42')" class="moreIn">
                                        자세히보기 <img src="@/assets/img/main/s3_arr.svg" alt="">
                                    </a>
                                </div>
                            </div>
                            <div class="tag hc fs14 fwtbold fcf abs w100">
                                nature
                            </div>
                        </li>
                        <li class="lst">
                            <div class="img">
                                <img src="@/assets/img/main/s3_img_4.jpg" alt="">
                            </div>
                            <div class="txt abs w100">
                                <div class="tit hc fs24 fwtbold fcf">
                                    신앙과 유산
                                </div>
                                <div class="wrt fs16 lh150 fce7">
                                    세대를 잇는<br class="mo_view"> 믿음의 뿌리
                                </div>
                                <div class="more">
                                    <a  @click="router.push('archive/44')" class="moreIn">
                                        자세히보기 <img src="@/assets/img/main/s3_arr.svg" alt="">
                                    </a>
                                </div>
                            </div>
                            <div class="tag hc fs14 fwtbold fcf abs w100">
                                faith and heritage
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
        
        <div class="s4" ref="s4SectionRef">
            <div class="inner inn1600 m_center">
                <div class="titArea">
                    <div class="tit hc fs40 fwtbold">
                        <span class="fcdo">시간 속에 쌓인</span><br class="mo_view"> 우강면 기록
                    </div>
                    <div class="wrt fs20 fc33">
                        연대기로 보는 우강면의 역사를 확인해보세요.
                    </div>
                </div>
                <ul class="lstArea flex">
                    <li class="lst lst01">
                        <div class="bgImg img">
                            <img src="@/assets/img/main/s4_bg_1.png" alt="">
                        </div>
                        <div class="cover img">
                            <img src="@/assets/img/main/s4_bd_1.png" alt="" class="cvd">
                            <img src="@/assets/img/main/s4_bd_1_h.png" alt="" class="cvh">
                        </div>
                        <div class="cont flex column alc">
                            <img src="@/assets/img/main/s4_ill_1.png" alt="" class="ill">
                            <div class="tit fs40 fwtbold">1914</div>
                            <div class="wrt fs18 lh150">
                                면 통폐합으로 <span>범천면 성립</span>
                            </div>
                        </div>
                    </li>
                    <li class="lst lst02">
                        <div class="bgImg img">
                            <img src="@/assets/img/main/s4_bg_2.png" alt="">
                        </div>
                        <div class="cover img">
                            <img src="@/assets/img/main/s4_bd_2.png" alt="" class="cvd">
                            <img src="@/assets/img/main/s4_bd_2_h.png" alt="" class="cvh">
                        </div>
                        <div class="cont flex column alc">
                            <img src="@/assets/img/main/s4_ill_2.png" alt="" class="ill">
                            <div class="tit fs40 fwtbold">1942</div>
                            <div class="wrt fs18 lh150">
                                <span>우강면</span>으로 개칭
                            </div>
                        </div>
                    </li>
                    <li class="lst lst03">
                        <div class="bgImg img">
                            <img src="@/assets/img/main/s4_bg_3.png" alt="">
                        </div>
                        <div class="cover img">
                            <img src="@/assets/img/main/s4_bd_3.png" alt="" class="cvd">
                            <img src="@/assets/img/main/s4_bd_3_h.png" alt="" class="cvh">
                        </div>
                        <div class="cont flex column alc">
                            <img src="@/assets/img/main/s4_ill_3.png" alt="" class="ill">
                            <div class="tit fs40 fwtbold">2014</div>
                            <div class="wrt fs18 lh150">
                                프란치스코 <span>교황, 솔뫼성지 방문</span>
                            </div>
                        </div>
                    </li>
                    <li class="lst lst04">
                        <div class="bgImg img">
                            <img src="@/assets/img/main/s4_bg_4.png" alt="">
                        </div>
                        <div class="cover img">
                            <img src="@/assets/img/main/s4_bd_4.png" alt="" class="cvd">
                            <img src="@/assets/img/main/s4_bd_4_h.png" alt="" class="cvh">
                        </div>
                        <div class="cont flex column alc">
                            <img src="@/assets/img/main/s4_ill_4.png" alt="" class="ill">
                            <div class="tit fs40 fwtbold">2025</div>
                            <div class="wrt fs18 lh150">
                                한국전쟁 민간인 <span>희생자 유해 발굴</span>
                            </div>
                        </div>
                    </li>
                </ul>
                <div class="hstSwiper">
                    <div class="swiper-wrapper">
                        <div class="swiper-slide img">
                            <img src="@/assets/img/main/s4_mo_1.png" alt="">
                        </div>
                        <div class="swiper-slide img">
                            <img src="@/assets/img/main/s4_mo_2.png" alt="">
                        </div>
                        <div class="swiper-slide img">
                            <img src="@/assets/img/main/s4_mo_3.png" alt="">
                        </div>
                        <div class="swiper-slide img">
                            <img src="@/assets/img/main/s4_mo_4.png" alt="">
                        </div>
                    </div>
                    <div class="swiper-pagination hstPg"></div>
                </div>
            </div>
        </div>

        <div class="s5">
            <div class="inner inn1600 m_center">

                <div class="titArea">
                    <div class="tit hc fs40 fwtbold">
                        함께하는<br class="mo_view"> <span>우강면 아카이빙</span>
                    </div>
                    <div class="wrt fs20 lh150">
                        우강면의 기록을 직접 확인하고 들어보세요.
                    </div>
                </div>

                <div class="contArea flex">
                    <div class="panel panel01">
                        <div class="imgArea">
                            <div class="img pc_view">
                                <img src="@/assets/img/main/s5_bg_1.jpg" alt="">
                            </div>
                            <div class="img mo_view">
                                <img src="@/assets/img/main/s5_bg_1_mo.jpg" alt="">
                            </div>
                        </div>
                        <div class="txtArea abs flex alend w100">
                            <div class="txt fcf">
                                <div class="tit hc fs24 fwtbold">
                                    역사와 신앙, 솔뫼성지
                                </div>
                                <div class="wrt fs16">
                                    세대를 이어온 신앙의 발자취가 깃든 순례의 공간입니다.
                                </div>
                            </div>
                            <a href="" class="more fs16">
                                자세히 보기 <img src="@/assets/img/main/s3_arr.svg" alt="">
                            </a>
                        </div>
                    </div>
                    <div class="panel panel02">
                        <div class="imgArea">
                            <div class="img pc_view">
                                <img src="@/assets/img/main/s5_bg_2.jpg" alt="">
                            </div>
                            <div class="img mo_view">
                                <img src="@/assets/img/main/s5_bg_2_mo.jpg" alt="">
                            </div>
                        </div>
                        <div class="txtArea abs flex alend w100">
                            <div class="txt fcf">
                                <div class="cate inblock fs14">
                                    인터뷰 영상
                                </div>
                                <div class="tit hc fs24 fwtbold">
                                    역사와 신앙, 솔뫼성지
                                </div>
                                <div class="wrt fs16">
                                    세대를 이어온 신앙의 발자취가 깃든 순례의 공간입니다.
                                </div>
                            </div>
                            <button type="image" class="playBtn img">
                                <img src="@/assets/img/main/s5_play_ico.png" alt="">
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>

        <div class="s6" ref="s6SectionRef">
            <div class="inner inn1600 m_center">

                <div class="notsArea">
                    <div class="notsTit flex alc justy_btw hc fs32 fwtbold">
                        <span class="txt">공지사항</span>
                        <a href="#" class="more g_center">
                            <img src="@/assets/img/main/s6_plus_ico.svg" alt="">
                        </a>
                    </div>
                    <div class="notsSwiper">
                        <div class="swiper-wrapper">
                            <div class="swiper-slide">
                                <div class="lst">
                                    <a href="#">
                                        <div class="cate fcdo fs16">공지</div>
                                        <div class="tit fs20 fwtbold lh150">
                                            2025년 10월 신규 자료 업로드 일정 안내
                                        </div>
                                        <div class="con fs16 lh150 fc66">
                                            아카이빙 사이트 정기 점검(10/15) 예정
                                        </div>
                                        <div class="date fs14 fc88">
                                            2025.08.28
                                        </div>
                                    </a>
                                </div>
                            </div>
                            <div class="swiper-slide">
                                <div class="lst">
                                    <a href="#">
                                        <div class="cate fcdo fs16">공지</div>
                                        <div class="tit fs20 fwtbold lh150">
                                            2025년 10월 신규 자료 업로드 일정 안내
                                        </div>
                                        <div class="con fs16 lh150 fc66">
                                            아카이빙 사이트 정기 점검(10/15) 예정
                                        </div>
                                        <div class="date fs14 fc88">
                                            2025.08.28
                                        </div>
                                    </a>
                                </div>
                            </div>
                            <div class="swiper-slide">
                                <div class="lst">
                                    <a href="#">
                                        <div class="cate fcdo fs16">공지</div>
                                        <div class="tit fs20 fwtbold lh150">
                                            2025년 10월 신규 자료 업로드 일정 안내
                                        </div>
                                        <div class="con fs16 lh150 fc66">
                                            아카이빙 사이트 정기 점검(10/15) 예정
                                        </div>
                                        <div class="date fs14 fc88">
                                            2025.08.28
                                        </div>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div class="swiper-pagination notsPg"></div>
                    </div>
                </div>

                <div class="guideArea">
                    <div class="ill img abs">
                        <img src="@/assets/img/main/s6_ill.png" alt="">
                    </div>
                    <div class="subt hc fs20 fwt300 fcf">
                        더 쉽고 가까운 이용을 위한
                    </div>
                    <div class="tit hc fs32 fwtbold fcf">
                        우강면 디지털 아카이빙 안내
                    </div>
                    <ul class="lst flex">
                        <li>
                            <a href="#" class="lstIn flex alc justy_btw">
                                <span class="txt fs18 lh150 fcf">자주 묻는 질문</span>
                                <img src="@/assets/img/main/s6_arr_ico.svg" alt="" class="ico">
                            </a>
                        </li>
                        <li>
                            <a href="#" class="lstIn flex alc justy_btw">
                                <span class="txt fs18 lh150 fcf">오시는 길</span>
                                <img src="@/assets/img/main/s6_arr_ico.svg" alt="" class="ico">
                            </a>
                        </li>
                    </ul>
                </div>

            </div>
        </div>        

    </div>
</template>

<script setup>
const popupList = ref([])


const isTodaySame = (dateStr) => {
  const today = new Date();
  const saved = new Date(dateStr);

  return (
    today.getFullYear() === saved.getFullYear() &&
    today.getMonth() === saved.getMonth() &&
    today.getDate() === saved.getDate()
  );
};

const closePopup=(item)=>{
    item.close=true
}

// "오늘 하루 보지 않기" 클릭 시
const closeForToday = (item) => {
  const now = new Date().toISOString();
  localStorage.setItem(`hidePopupUntil_${item.boardId}`, now);
  closePopup(item)
};

// 현재 표시할 팝업들
const visiblePopups = computed(() => {
  return popupList.value.filter((popup) => {
    const saved = localStorage.getItem(`hidePopupUntil_${popup.boardId}`);
    const isHiddenToday = saved && isTodaySame(saved);

    // 시작-종료 날짜 체크
    const today = new Date();
    const start = new Date(popup.startDt);
    const end = new Date(popup.endDt);
    end.setHours(23, 59, 59, 999);

    const isInRange = today >= start && today <= end;

    return !isHiddenToday && isInRange;
  });
});
onMounted(()=>{
    getPopup().then((res)=>{
        popupList.value = res.list
    })
})
import {getPopup} from "./DashboardApi";

import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import Swiper from 'swiper'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import router from '@/router'
/* ===========================
   S1 : 메인 비주얼 배너
   =========================== */

const bannerSwiperRef = ref(null)
let bannerSwiperInstance = null

onMounted(() => {
  if (!bannerSwiperRef.value) return

  bannerSwiperInstance = new Swiper(bannerSwiperRef.value, {
    modules: [Autoplay, Pagination],
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    pagination: {
      el: bannerSwiperRef.value.querySelector('.banPg'),
      clickable: true,
    },
  })
})

onBeforeUnmount(() => {
  if (bannerSwiperInstance) {
    bannerSwiperInstance.destroy(true, true)
    bannerSwiperInstance = null
  }
})

/* ===========================
   S2 : 마을 따라 걷는 우강
   =========================== */

const s2SectionRef = ref(null)
let s2SwiperInstances = []

const s2UpdateMapByActiveSlide = () => {
  const root = s2SectionRef.value
  if (!root) return

  const activeInfoBox = root.querySelector('.infoPanel .infoArea .infoBox.act')
  if (!activeInfoBox) return

  const swiperEl = activeInfoBox.querySelector('.vlgSwiper')
  const swiper = swiperEl?.swiper
  if (!swiper) return

  const idx = swiper.activeIndex
  const realSlides = activeInfoBox.querySelectorAll('.swiper-slide')
  const currentSlide = realSlides[idx]
  if (!currentSlide) return

  const slideClass = Array.from(currentSlide.classList).find(cls =>
    /^slide_\d+_\d+$/.test(cls)
  )
  if (!slideClass) return

  const mapClass = slideClass.replace('slide_', 'map_')

  const activeMapArea = root.querySelector('.mapPanel .mapArea.act')
  if (!activeMapArea) return

  activeMapArea.querySelectorAll('.map').forEach(m => m.classList.remove('on'))

  const targetMap = activeMapArea.querySelector('.' + mapClass)
  if (targetMap) targetMap.classList.add('on')
}

// s2 전용 onMounted
onMounted(() => {
  const root = s2SectionRef.value
  if (!root) return

  const s2TabList = root.querySelectorAll('.infoPanel .tabArea .tab')
  const s2InfoBoxList = root.querySelectorAll('.infoPanel .infoArea .infoBox')
  const s2MapAreaList = root.querySelectorAll('.mapPanel .mapArea')

  // 1) 탭 기능
  s2TabList.forEach((tabItem, tabIndex) => {
    tabItem.addEventListener('click', () => {
      // 탭 on
      s2TabList.forEach(tab => tab.classList.remove('on'))
      tabItem.classList.add('on')

      // infoBox act
      s2InfoBoxList.forEach((infoBox, idx) => {
        infoBox.classList.toggle('act', idx === tabIndex)
      })

      // mapArea act
      s2MapAreaList.forEach((mapArea, idx) => {
        mapArea.classList.toggle('act', idx === tabIndex)
      })

      s2UpdateMapByActiveSlide()
    })
  })

  // 2) Swiper 설정
  const s2SwiperContainers = root.querySelectorAll('.vlgSwiper')

  s2SwiperContainers.forEach(swiperEl => {
    const parentInfoBox = swiperEl.closest('.infoBox')

    const instance = new Swiper(swiperEl, {
      modules: [Autoplay, Navigation],
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      loop: false,
      observer: true,
      observeParents: true,
      navigation: {
        nextEl: parentInfoBox.querySelector('.vlgNext'),
        prevEl: parentInfoBox.querySelector('.vlgPrev'),
      },
      on: {
        slideChange: () => {
          s2UpdateMapByActiveSlide()
        },
      },
    })

    s2SwiperInstances.push(instance)
  })

  // 3) 최초 맵 상태 세팅
  s2UpdateMapByActiveSlide()
})

// 2 전용 onBeforeUnmount
onBeforeUnmount(() => {
  s2SwiperInstances.forEach(sw => sw.destroy(true, true))
  s2SwiperInstances = []
})

/* ===========================
   S3 : 테마별 우강 아카이빙
   =========================== */
const s3SectionRef = ref(null)
const s3HoverListeners = [] 

onMounted(() => {
  const root = s3SectionRef.value
  if (!root) return

  const items = root.querySelectorAll('.lstArea .lst')

  items.forEach((item) => {
    const moreEl = item.querySelector('.more')
    if (!moreEl) return

    const handleEnter = () => {
      moreEl.classList.add('on')
    }

    const handleLeave = () => {
      moreEl.classList.remove('on')
    }

    item.addEventListener('mouseenter', handleEnter)
    item.addEventListener('mouseleave', handleLeave)

    s3HoverListeners.push({
      el: item,
      enter: handleEnter,
      leave: handleLeave,
    })
  })
})

onBeforeUnmount(() => {
  s3HoverListeners.forEach(({ el, enter, leave }) => {
    el.removeEventListener('mouseenter', enter)
    el.removeEventListener('mouseleave', leave)
  })
  s3HoverListeners.length = 0
})


/* ===========================
   S4 : 시간 속에 쌓인 우강면 기록
   =========================== */

const s4SectionRef = ref(null)

let s4Items = []
let s4Index = 0
const s4Delay = 2000
let s4TimerId = null

let hstSwiperInstance = null

const startS4Sequence = () => {
  if (!s4Items.length) return

  // 모든 li에서 act 제거
  s4Items.forEach(li => li.classList.remove('act'))

  // 현재 인덱스에 act 추가
  s4Items[s4Index].classList.add('act')

  // 다음 인덱스로
  s4Index = (s4Index + 1) % s4Items.length

  // 재귀 타이머
  s4TimerId = setTimeout(startS4Sequence, s4Delay)
}

onMounted(() => {
  const root = s4SectionRef.value
  if (!root) return

  // 1) 시퀀스용 li 수집
  s4Items = Array.from(root.querySelectorAll('.lstArea .lst'))
  s4Index = 0

  if (s4Items.length > 0) {
    startS4Sequence()
  }

  // 2) 모바일 Swiper (hstSwiper)
  const hstEl = root.querySelector('.hstSwiper')
  if (hstEl) {
    hstSwiperInstance = new Swiper(hstEl, {
      modules: [Autoplay, Pagination],
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      loop: true,
      slidesPerView: 1.5,
      spaceBetween: 2,
      observer: true,
      observeParents: true,
      pagination: {
        el: hstEl.querySelector('.hstPg'),
        type: 'progressbar',
      },
    })
  }
})

onBeforeUnmount(() => {
  // 1) 시퀀스 타이머 정리
  if (s4TimerId) {
    clearTimeout(s4TimerId)
    s4TimerId = null
  }

  // 2) Swiper 정리
  if (hstSwiperInstance) {
    hstSwiperInstance.destroy(true, true)
    hstSwiperInstance = null
  }
})

/* ===========================
   S6 : 공지사항 슬라이더
   =========================== */

const s6SectionRef = ref(null)
let notsSwiperInstance = null

onMounted(() => {
  const root = s6SectionRef.value
  if (!root) return

  const swiperEl = root.querySelector('.notsSwiper')
  if (!swiperEl) return

  notsSwiperInstance = new Swiper(swiperEl, {
    modules: [Pagination],
    breakpoints: {
      0: {
        slidesPerView: 1.2,
        spaceBetween: 16,
        allowTouchMove: true,
        pagination: {
          el: swiperEl.querySelector('.notsPg'),
          type: 'progressbar',
        },
      },
      880: {
        slidesPerView: 3,
        spaceBetween: 16,
        allowTouchMove: false, // PC에서 드래그 비활성화
        // pagination 없음 → 데스크탑에선 진행바 안 보이게
      },
    },
  })
})

onBeforeUnmount(() => {
  if (notsSwiperInstance) {
    notsSwiperInstance.destroy(true, true)
    notsSwiperInstance = null
  }
})
</script>


<style scoped>
</style>
<style>
        #pop .popBg {height: 100%; background: rgba(0,0,0,0.5);}
        #pop .popBox {position: fixed; z-index: 99999; max-width: 50rem; border-radius: 1rem; overflow: hidden;}
        #pop .popBox .imgArea {}
        .popBox{
            min-width: 400px;
            min-height: 100px;
        }
        #pop .popBox .imgArea img {width: 100%; display: block;}
        #pop .popBox .txtArea {background: var(--pcr); display: flex;}
        #pop .popBox .txtArea .popBtn {color: #fff; flex: 1; padding: 0.6rem 0; font-size: 1.4rem;height:48px}
        #pop .popBox .txtArea .popBtn + .popBtn::before {content: ''; display: block; position: absolute; width: 1px; height: 60%; background: #fff; left: 0; top: 50%; transform: translateY(-50%);}
        @media all and (max-width: 740px){
            #pop .popBox {top: 50% !important; left: 50% !important; transform: translate(-50%,-50%); max-width: 90%; width: 90%;}
            #pop .popBox .txtArea .popBtn {font-size: 2.4rem; padding: 2rem 0;}
        }
</style>