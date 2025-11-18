<template>
  <div class="pt-0 pb-2 px-4">
    <div class="swiper-container">
      <swiper
        :modules="modules"
        :slides-per-view="4"
        :slides-per-group="1"
        :space-between="20"
        :loop="true"
        :autoplay="{
          delay: 6000,
          disableOnInteraction: false,
        }"
        :breakpoints="{
          320: { slidesPerView: 1, spaceBetween: 10 },
          640: { slidesPerView: 2, spaceBetween: 15 },
          960: { slidesPerView: 3, spaceBetween: 20 },
          1280: { slidesPerView: 4, spaceBetween: 20 },
        }"
        class="program-swiper"
      >
        <swiper-slide v-for="program in programs" :key="program.id">
          <v-card class="program-card" elevation="8" hover @click="readMore(program)" style="cursor: pointer;">
            <v-img :src="program.image" height="250" cover class="card-image">
              <div class="image-overlay">
                <v-chip
                  :color="program.categoryColor"
                  size="large"
                  class="ma-2"
                >
                  <v-icon left>{{ program.categoryIcon }}</v-icon>
                  {{ program.category }}
                </v-chip>
              </div>
            </v-img>

            <v-card-title class="text-h5 font-weight-bold pa-6 pb-2">
              {{ program.title }}
            </v-card-title>

            <v-card-text class="pa-6 pt-2 pb-0">
              <p class="text-body-1 text-grey-darken-1 mb-4 description-text">
                {{ program.description }}
              </p>

              <!-- Row 1: Days and Dollar -->
              <v-row class="mb-2 mt-3">
                <v-col cols="3" class="py-0">
                  <div class="d-flex align-center">
                    <v-icon color="primary" class="mr-2"
                      >mdi-clock-outline</v-icon
                    >
                    <span class="text-body-2">{{ program.duration }}</span>
                  </div>
                </v-col>
                <v-col cols="7" class="py-0 d-flex justify-end">
                  <div class="d-flex align-center">
                    <v-icon color="warning" class="mr-2">mdi-star</v-icon>
                    <span class="text-body-2"
                      >{{ program.rating }} ({{
                        program.commentsCount
                      }}
                      reviews)</span
                    >
                  </div>
                </v-col>
              </v-row>
            </v-card-text>

            <v-card-actions class="pa-6 pt-0">
              <v-btn
                color="primary"
                variant="tonal"
                size="large"
                block
                @click.stop="readMore(program)"
              >
                <v-icon left class="pr-2">mdi-book-open</v-icon>
                Read More
              </v-btn>
            </v-card-actions>
          </v-card>
        </swiper-slide>
      </swiper>
    </div>

    <v-row class="mt-0 mb-3">
      <v-col cols="12" class="text-center">
        <v-btn
          color="primary"
          variant="outlined"
          size="large"
          class="mr-4"
          @click="viewAllPrograms"
        >
          <v-icon left>mdi-view-grid</v-icon>
          View All Programs
        </v-btn>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default {
  name: "ProgramCards",
  components: {
    Swiper,
    SwiperSlide,
  },
  data() {
    return {
      modules: [Autoplay],
      programs: [
        {
          id: 1,
          title: "Manaslu Circuit Trek",
          description:
            "Experience one of Nepal's most spectacular treks around the eighth highest mountain in the world. This challenging yet rewarding journey offers stunning views and cultural immersion.",
          image:
            "https://as2.ftcdn.net/jpg/15/11/03/01/1000_F_1511030100_gKcNAmzJ3rT3p9vEo1lFL4v6iUUedABs.webp",
          category: "Trekking",
          categoryColor: "orange",
          categoryIcon: "mdi-hiking",
          duration: "14 Days",
          price: "$1,200",
          rating: "4.9/5",
          groupSize: "Max 12",
          commentsCount: 100,
        },
        {
          id: 2,
          title: "Annapurna Base Camp Trek",
          description:
            "Journey to the base of the magnificent Annapurna massif. This classic trek combines breathtaking mountain scenery with diverse landscapes and rich cultural experiences.",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          category: "Trekking",
          categoryColor: "orange",
          categoryIcon: "mdi-hiking",
          duration: "12 Days",
          price: "$950",
          rating: "4.8/5",
          groupSize: "Max 15",
          commentsCount: 100,
        },
        {
          id: 3,
          title: "Himalayan Meditation Retreat",
          description:
            "Find inner peace and spiritual awakening in the serene mountains of Nepal. Join our meditation retreats led by experienced masters in traditional ashrams.",
          image:
            "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          category: "Meditation",
          categoryColor: "purple",
          categoryIcon: "mdi-meditation",
          duration: "7 Days",
          price: "$650",
          rating: "4.9/5",
          groupSize: "Max 20",
          commentsCount: 100,
        },
        {
          id: 4,
          title: "Yoga & Wellness Program",
          description:
            "Rejuvenate your mind, body, and soul with our comprehensive yoga program. Practice in beautiful natural settings with certified instructors.",
          image:
            "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          category: "Yoga",
          categoryColor: "green",
          categoryIcon: "mdi-yoga",
          duration: "10 Days",
          price: "$750",
          rating: "4.8/5",
          groupSize: "Max 18",
          commentsCount: 100,
        },
        {
          id: 5,
          title: "Cultural Heritage Tour",
          description:
            "Explore Nepal's rich cultural heritage through ancient temples, monasteries, and traditional villages. Experience authentic local life and traditions.",
          image:
            "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          category: "Culture",
          categoryColor: "indigo",
          categoryIcon: "mdi-temple-hindu",
          duration: "8 Days",
          price: "$550",
          rating: "4.7/5",
          groupSize: "Max 16",
          commentsCount: 100,
        },
        {
          id: 6,
          title: "Wildlife Safari Adventure",
          description:
            "Discover Nepal's incredible wildlife in Chitwan National Park. Spot rhinos, tigers, and exotic birds in their natural habitat.",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          category: "Wildlife",
          categoryColor: "brown",
          categoryIcon: "mdi-camera",
          duration: "5 Days",
          price: "$400",
          rating: "4.6/5",
          groupSize: "Max 12",
          commentsCount: 100,
        },
      ],
    };
  },
  methods: {
    readMore(program) {
      this.$router.push(`/program/${program.id}`);
    },
    viewAllPrograms() {
        this.$router.push("/programs");
    },
  },
};
</script>

<style scoped>
.program-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
}

.program-card:hover {
  transform: translateY(-12px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.15) !important;
}

.card-image {
  position: relative;
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.3));
}

.description-text {
  min-height: 120px;
}

.swiper-container {
  padding: 10px 0;
  width: 100%;
}

.program-swiper {
  width: 100%;
  padding: 0 0 10px 0;
}

.program-swiper :deep(.swiper-slide) {
  height: auto;
  display: flex;
}
</style>
