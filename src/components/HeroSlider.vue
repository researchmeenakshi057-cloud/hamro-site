<template>
  <v-carousel
    height="550"
    cycle
    interval="4000"
    show-arrows="hover"
    hide-delimiters
    rounded="0"
  >
    <v-carousel-item
      v-for="(slide, i) in slides"
      :key="i"
      :src="slide.src"
      cover
    >
      <div class="carousel-overlay">
        <v-container class="fill-height d-flex align-center">
          <v-row>
            <v-col cols="12" md="8">
              <div class="text-white">
                <h1 class="text-h2 font-weight-bold mb-4 text-shadow">
                  {{ slide.title }}
                </h1>
                <p class="text-h5 mb-6 text-shadow">
                  {{ slide.subtitle }}
                </p>
                <v-btn
                  color="success"
                  size="x-large"
                  variant="elevated"
                  class="mr-4"
                  @click="exploreTours"
                >
                  <v-icon left>mdi-calendar-plus</v-icon>
                  Explore Tours
                </v-btn>
                <!-- <v-btn color="white" size="x-large" variant="outlined">
                  <v-icon left>mdi-play</v-icon>
                  Watch Video
                </v-btn> -->
              </div>
            </v-col>
          </v-row>
        </v-container>
      </div>
    </v-carousel-item>
  </v-carousel>
</template>

<script>
export default {
  name: "HeroSlider",
  data() {
    return {
      slides: [
        {
          src: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          title: "Discover the Majestic Himalayas",
          subtitle:
            "Experience the breathtaking beauty of Nepal's mountain peaks and pristine landscapes",
          programId: 1,
        },
        {
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          title: "Find Inner Peace Through Meditation",
          subtitle:
            "Join our meditation retreats in sacred ashrams surrounded by nature's tranquility",
          programId: 3,
        },
        {
          src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          title: "Practice Yoga in Paradise",
          subtitle:
            "Rejuvenate your mind, body, and soul with yoga sessions in Nepal's serene environment",
          programId: 4,
        },
        {
          src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          title: "Explore Ancient Temples",
          subtitle:
            "Immerse yourself in Nepal's rich cultural heritage and spiritual traditions",
          programId: 5,
        },
      ],
    };
  },
  methods: {
    exploreTours() {
      // Navigate to the first program (Manaslu Circuit Trek)
      this.$router.push("/program/1");
    },
  },
};
</script>

<style scoped>
.carousel-overlay {
  background: linear-gradient(45deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.2));
  height: 100%;
}

.text-shadow {
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
}
</style>
