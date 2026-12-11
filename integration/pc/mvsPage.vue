<script>
import { MvsPage } from "czx-vue2-ui";
import "czx-vue2-ui/dist/czx-ui.css";
import czxIcon from "./icon";

export default {
  extends: MvsPage,
  props: {
    pageSizes: {
      type: Array,
      default: () => window.g.pageSizes
    }
  },
  data() {
    return { CZXIcon: czxIcon };
  },
  methods: {
    getPage() {
      // console.log('page route==========', this.$store.state.tagsView.visitedViews)
      let visitedViews = this.$store.state.tagsView.visitedViews;
      let postData = null;
      visitedViews.forEach(itm => {
        if (itm.path === this.$route.path) {
          if (itm.params.page) {
            // this.change(itm.params.page, itm.params.size)
            postData = {
              currentPage: itm.params.page,
              pageSize: itm.params.size
            };
          }
        }
      });
      return postData;
    },
    change(page, size) {
      // console.log("visitedViews=====", this.$store.state.tagsView.visitedViews);
      if(!this.needhandelRefresh){
      let visitedViews = this.$store.state.tagsView.visitedViews;
      // console.log(this.$route);
      visitedViews.forEach(itm => {
        if (itm.path === this.$route.path) {
          if (itm.params && itm.params.page) {
            itm.params.page = page;
            itm.params.size = size;
          }
            try{
          this.$nextTick(() => {
            this.$store.dispatch("tagsView/updateVisitedView", itm);
          });
            }catch (e) {

            }

        }
      });
      }

      MvsPage.methods.change.call(this, page, size);
    }
  },
  mounted() {
    if (!this.needhandelRefresh) {
      let _time = setTimeout(() => {
        let visitedViews = this.$store.state.tagsView.visitedViews;
        visitedViews.forEach(itm => {
          if (itm.path === this.$route.path) {
            if (itm.params?.page) {
              this.change(itm.params.page, itm.params.size);
            }
          }
        });
        this.$nextTick(() => {
          clearTimeout(_time);
        });
      }, 300);
    }
  }
};
</script>
