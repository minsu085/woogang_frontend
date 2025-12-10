import request from '@/utils/axios'
  
  export function getBoard(param) {
    return request({
      url: `/cms/user/faq/board`,
      meta: { apiVersion: "1.0.0" },
      method: "GET",
      headers: { "Content-Type": "application/json" },
      notify: { kind: 'none' }
    })
  }

  export function boardDetail(param) {
    return request({
      url: `/cms/user/faq/boardDetail/${param}`,
      meta: { apiVersion: "1.0.0" },
      method: "GET",
      headers: { "Content-Type": "application/json" },
      notify: { kind: 'none' }
    })
  }