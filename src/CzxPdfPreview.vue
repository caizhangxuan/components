<template>
  <div>
    <czx-dialog
      :visible.sync="previewDialog"
      :title="dialogTitle"
      :append-to-body="appendToBody"
      :modal-append-to-body="modalAppendToBody"
      :width="width"
      :top="top"
    >
      <div>
        <div class="tools">
          <el-button
            :theme="'default'"
            type="submit"
            :title="'上一页'"
            @click.stop="prePage"
            class="mr10"
          >
            上一页
          </el-button>
          <el-button
            :theme="'default'"
            type="submit"
            :title="'下一页'"
            @click.stop="nextPage"
            class="mr10"
          >
            下一页
          </el-button>
        </div>
        <pdf
          ref="pdf"
          :src="url"
          v-loading="pdfLoading"
          :page="pageNum"
          :rotate="pageRotate"
          @progress="loadedRatio = $event"
          @page-loaded="pageLoaded($event)"
          @num-pages="pageTotalNum = $event"
          @error="pdfError($event)"
          @link-clicked="pageNum = $event"
        />
        <div>
          <div class="page">{{ pageNum }}/{{ pageTotalNum }}</div>
        </div>
      </div>
    </czx-dialog>
  </div>
</template>

<script>
import pdf from "vue-pdf";
import CzxDialog from "./CzxDialog.vue";

export default {
  name: "CzxPdfPreview",
  components: {
    CzxDialog,
    pdf
  },
  props: {
    title: {
      type: String,
      default: ""
    },
    width: {
      type: [String, Number],
      default: "80%"
    },
    top: {
      type: String,
      default: "5vh"
    },
    appendToBody: {
      type: Boolean,
      default: true
    },
    modalAppendToBody: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      previewDialog: false,
      pdfLoading: false,
      url: "",
      pdfTitle: "",
      pageNum: 1,
      pageTotalNum: 1,
      pageRotate: 0,
      loadedRatio: 0,
      curPageNum: 0
    };
  },
  computed: {
    dialogTitle() {
      return this.pdfTitle || this.title || "";
    }
  },
  methods: {
    /**
     * 预览PDF
     */
    openPdfFn(row) {
      this.pdfLoading = true;
      this.previewDialog = true;
      this.pageNum = 1;
      this.pageTotalNum = 1;
      this.pageRotate = 0;
      this.url = typeof row === "string" ? row : (row && row.url) || "";
      this.pdfTitle = row && typeof row === "object" ? row.name || "" : "";
    },
    prePage() {
      let page = this.pageNum;
      page = page > 1 ? page - 1 : this.pageTotalNum;
      this.pageNum = page;
    },
    nextPage() {
      let page = this.pageNum;
      page = page < this.pageTotalNum ? page + 1 : 1;
      this.pageNum = page;
    },
    clock() {
      this.pageRotate += 90;
    },
    counterClock() {
      this.pageRotate -= 90;
    },
    pageLoaded(e) {
      this.pdfLoading = false;
      this.curPageNum = e;
    },
    pdfError(error) {
      this.pdfLoading = false;
      console.error(error);
      this.$emit("error", error);
    }
  }
};
</script>
