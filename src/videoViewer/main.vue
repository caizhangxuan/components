<template>
  <div class="_scq_video-viewer">
    <div class="_scq_video-viewer_options">
      <span class="" @click="close"><i class="f-size-20 icon scq-close-icon"></i></span>
    </div>
    <video class="_scq_video-viewer_video" :src="url" controls="controls" autoplay></video>
  </div>
</template>

<script>
export default {
  name: "CzxVideoViewer",
  data(){
    return {
      url:null
    }
  },
  methods: {
  },
  beforeDestroy(){
    this.close()
  },
}
</script>

<style scoped>
._scq_video-viewer{
  position: fixed;
  right: 30px;
  bottom: 50px;
  z-index:100
}
._scq_video-viewer_options{
  position: absolute;
  top: 0;
  left: -20px;

}
._scq_video-viewer_video{
  max-height: 600px;
  max-width: 800px;
}
.scq-close-icon{
  position: relative;
  height: 1em;
  width: 1em;
  display: block;
  background-color: rgba(0, 0, 0, .4);
  cursor: pointer;
}
.scq-close-icon:hover{
  background-color: rgba(0, 0, 0, .7);
}
.scq-close-icon::after,.scq-close-icon::before{
  content: "";
  width: 75%;
  height: 1px;
  background-color: #fff;
  transition: ease .5;
  position: absolute;
  top: 50%;
  left: 50%;
}
.scq-close-icon::after{
  transform: translate(-50%,-50%) rotate(45deg);
}
.scq-close-icon::before{
  transform: translate(-50%,-50%) rotate(-45deg);
}
</style>
