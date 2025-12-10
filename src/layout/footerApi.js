import request from '@/utils/axios'

export function getSiteApi() {
    return request({
      url: `/cms/user/site/board`,
      meta: { apiVersion: "1.0.0" },
      method: "GET",
      headers: { "Content-Type": "application/json" },
      notify: { kind: 'none' }
    })
  }