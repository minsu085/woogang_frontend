import request from '@/utils/axios'

  export function getBoard(param) {
    return request({
      url: `/cms/user/loc/board`,
      meta: { apiVersion: "1.0.0" },
      method: "GET",
      params:param,
      headers: { "Content-Type": "application/json" },
      notify: { kind: 'none' }
    })
  }
  export function getPhoto(param) {
    return request({
      url: `/cms/user/locDetail/board`,
      meta: { apiVersion: "1.0.0" },
      method: "GET",
      params:param,
      headers: { "Content-Type": "application/json" },
      notify: { kind: 'none' }
    })
  }

  export function getMenuApi() {
    return request({
      url: `/cms/user/loc/menu`,
      meta: { apiVersion: "1.0.0" },
      method: "GET",
      headers: { "Content-Type": "application/json" },
      notify: { kind: 'none' }
    })
  }

  export function saveMenuListApi(data) {
    return request({
      url: `/cms/user/loc/menu`,
      meta: { apiVersion: "1.0.0" },
      method: "POST",
      data: data,
      headers: { "Content-Type": "application/json" },
      notify: { kind: 'none' }
    })
  }

  export function boardDetail(param) {
    return request({
      url: `/cms/user/loc/boardDetail/${param}`,
      meta: { apiVersion: "1.0.0" },
      method: "GET",
      headers: { "Content-Type": "application/json" },
      notify: { kind: 'none' }
    })
  }
  
  export function updateAprvCd(data) {
    return request({
      url: `/cms/user/loc/updateAprvCd`,
      meta: { apiVersion: "1.0.0" },
      method: "POST",
      data: data,
      headers: { "Content-Type": "application/json" },
      notify: { kind: 'none' }
    })
  }

  export function deleteAppliListApi(data) {
    return request({
      url: `/cms/user/loc/deleteBoard`,
      meta: { apiVersion: "1.0.0" },
      method: "POST",
      data: data,
      headers: { "Content-Type": "application/json" },
      notify: { kind: 'none' }
    })
  }

  export function updateUseYnApi(data) {
    return request({
      url: `/cms/user/loc/useYn`,
      meta: { apiVersion: "1.0.0" },
      method: "POST",
      data: data,
      headers: { "Content-Type": "application/json" },
      notify: { kind: 'none' }
    })
  }

   export function saveBoard(param,file=false) {
      const formData = new FormData()
      if(file){
        for (let file of param.filesA) {
          formData.append('boardFileA', file.file)
        }
      }
      formData.append('deleteFile', new Blob([JSON.stringify(param.deleteFile)], { type: 'application/json' }))
      formData.append('boardInfo', new Blob([JSON.stringify(param.data)], { type: 'application/json' }))
      return request({
        url: `/cms/user/loc/saveBoard`,
        meta: { apiVersion: '1.0.0' },
        method: 'POST',
        headers: { 'Content-Type': 'multipart/form-data' },
        data: formData,
        notify: { kind: 'server' }
      })
    }