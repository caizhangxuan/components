import Vue from 'vue';
import videoViewer from './main.vue';
let viewer = null

const viewerConstructor = Vue.extend(videoViewer)
function init(){
  return new viewerConstructor({
    el:document.createElement("div")
  })
}

function destroyDom(){
  document.body.removeChild(viewer.$el)
  viewer = null
}

function showViewer(url){
  if(viewer && url === viewer.url) return
  viewer&&destroyDom()
  viewer = init()
  viewer.url = url
  viewer.close = destroyDom
  document.body.appendChild(viewer.$el)
}


export default showViewer

