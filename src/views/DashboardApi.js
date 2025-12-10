import request from '@/utils/axios'

export function getPopup() {
    return request({
      url: `/cms/user/popup/board`,
      meta: { apiVersion: "1.0.0" },
      method: "GET",
      headers: { "Content-Type": "application/json" },
      notify: { kind: 'none' }
    })
  }