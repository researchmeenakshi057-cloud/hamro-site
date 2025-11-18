<template>
  <v-app>
    <Header />
    <v-main>
      <router-view />
    </v-main>
    <Footer />

    <!-- Scroll to Top FAB -->
    <v-tooltip location="left" text="Scroll to Top">
      <template v-slot:activator="{ props }">
        <v-btn
          v-bind="props"
          v-show="showFab"
          icon
          fixed
          bottom
          right
          color="success"
          size="sm"
          elevation="12"
          class="scroll-to-top-fab"
          @click="scrollToTop"
        >
          <v-icon>mdi-arrow-up</v-icon>
        </v-btn>
      </template>
    </v-tooltip>

    <!-- Support FAB -->
    <v-tooltip location="left" text="Support">
      <template v-slot:activator="{ props }">
        <v-btn
          v-bind="props"
          icon
          fixed
          bottom
          left
          color="primary"
          size="lg"
          elevation="12"
          class="any-query-fab"
          @click="goToContact"
        >
          <v-icon size="x-large">mdi-headset</v-icon>
        </v-btn>
      </template>
    </v-tooltip>
  </v-app>
</template>

<script>
import Header from "./components/Header.vue";
import Footer from "./components/Footer.vue";

export default {
  name: "App",
  components: {
    Header,
    Footer,
  },
  data() {
    return {
      showFab: false,
    };
  },
  watch: {
    $route() {
      // Reset FAB visibility
      this.showFab = false;
      // Scroll to top when route changes
      this.$nextTick(() => {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      });
    },
  },
  mounted() {
    window.addEventListener("scroll", this.handleScroll);
    // Scroll to top on initial mount
    window.scrollTo(0, 0);
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.handleScroll);
  },
  methods: {
    handleScroll() {
      // Show FAB when user scrolls down more than 300px
      this.showFab = window.scrollY > 300;
    },
    scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    },
    goToContact() {
      this.$router.push("/contact");
    },
  },
};
</script>

<style>
html {
  scroll-behavior: smooth;
}

.scroll-to-top-fab {
  position: fixed !important;
  bottom: 24px !important;
  right: 24px !important;
  z-index: 1000;
  border-radius: 50% !important;
  width: 56px !important;
  height: 56px !important;
  min-width: 56px !important;
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.scroll-to-top-fab:hover {
  transform: translateY(-4px);
}

.any-query-fab {
  position: fixed !important;
  bottom: 24px !important;
  left: 24px !important;
  z-index: 1000;
  border-radius: 50% !important;
  width: 56px !important;
  height: 56px !important;
  min-width: 56px !important;
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.any-query-fab:hover {
  transform: translateY(-4px);
}
</style>
