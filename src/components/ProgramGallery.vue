<template>
  <div>
    <v-row no-gutters>
      <v-col
        v-for="image in images"
        :key="image.id"
        cols="12"
        sm="6"
        md="4"
        class="gallery-col"
      >
        <div class="gallery-item" @click="openLightbox(image)">
          <v-img
            :src="image.src"
            :alt="image.alt"
            cover
            class="gallery-image"
            :lazy-src="image.thumbnail"
            height="250"
          >
            <div class="image-overlay">
              <div class="overlay-content">
                <v-icon color="white" size="48">mdi-magnify-plus</v-icon>
              </div>
            </div>
          </v-img>
        </div>
      </v-col>
    </v-row>

    <!-- Lightbox Dialog -->
    <v-dialog
      v-model="lightboxOpen"
      class="lightbox-dialog"
      content-class="lightbox-dialog-content"
    >
      <div v-if="selectedImage" class="lightbox-container">
        <v-btn
          icon
          variant="text"
          class="lightbox-close-btn"
          @click="closeLightbox"
        >
          <v-icon color="white" size="32">mdi-close</v-icon>
        </v-btn>
        <v-img
          :src="selectedImage.src"
          :alt="selectedImage.alt"
          cover
          class="lightbox-image"
        ></v-img>
      </div>
    </v-dialog>
  </div>
</template>

<script>
export default {
  name: "ProgramGallery",
  props: {
    images: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      lightboxOpen: false,
      selectedImage: null,
    };
  },
  methods: {
    openLightbox(image) {
      this.selectedImage = image;
      this.lightboxOpen = true;
    },
    closeLightbox() {
      this.lightboxOpen = false;
      this.selectedImage = null;
    },
  },
};
</script>

<style scoped>
.gallery-col {
  padding: 0 !important;
}

.gallery-item {
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: box-shadow 0.3s ease;
  height: 100%;
}

.gallery-item:hover {
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}

.gallery-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease;
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 0.7) 100%
  );
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.overlay-content {
  text-align: center;
  transform: translateY(20px);
  transition: transform 0.3s ease;
}

/* Lightbox Styles */
.lightbox-dialog :deep(.v-overlay__content) {
  background: transparent !important;
  max-width: 100vw !important;
  max-height: 100vh !important;
  width: 100vw !important;
  height: 100vh !important;
  margin: 0 !important;
  padding: 0 !important;
  box-shadow: none !important;
}

.lightbox-dialog-content {
  width: 100vw !important;
  height: 100vh !important;
  max-width: 100vw !important;
  max-height: 100vh !important;
  margin: 0 !important;
  padding: 0 !important;
}

.lightbox-container {
  position: relative;
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.95);
}

.lightbox-close-btn {
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 10;
  background: rgba(0, 0, 0, 0.5) !important;
  backdrop-filter: blur(4px);
}

.lightbox-close-btn:hover {
  background: rgba(0, 0, 0, 0.7) !important;
}

.lightbox-image {
  width: 100%;
  height: 100vh;
  object-fit: cover;
}
</style>
