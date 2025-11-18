<template>
  <v-card
    class="mb-8 pt-4 review-summary-white-text"
    elevation="0"
  >
    <v-card-title
      class="text-title-1 font-weight-bold pa-6 pt-0"
      color="primary"
    >
      <v-icon left color="primary">mdi-star-circle</v-icon>
      Review Summary
    </v-card-title>
    <v-card-text class="pa-6 pt-0">
      <v-row>
        <!-- Left Side: Rating Breakdown -->
        <v-col cols="12" md="7" class="pr-0">
          <div
            v-for="star in [5, 4, 3, 2, 1]"
            :key="star"
            class="d-flex align-center mb-3"
          >
            <span
              class="text-body-2 font-weight-bold mr-3"
              style="min-width: 20px;"
            >
              {{ star }}
            </span>
            <v-progress-linear
              :model-value="getRatingPercentage(star)"
              color="warning"
              height="8"
              rounded
              class="flex-grow-1 mr-3"
            ></v-progress-linear>
            <span
              class="text-caption"
              style="min-width: 40px;"
            >
              {{ getRatingCount(star) }}
            </span>
          </div>
        </v-col>

        <!-- Right Side: Overall Rating -->
        <v-col cols="12" md="5" class="text-center pl-0">
          <div class="mb-2">
            <span
              class="text-h3 font-weight-bold"
            >
              {{ averageRating.toFixed(1) }}
            </span>
          </div>
          <div class="mb-2">
            <v-rating
              :model-value="averageRating"
              color="warning"
              density="compact"
              size="large"
              readonly
              half-increments
            ></v-rating>
          </div>
          <div>
            <span class="text-body-2">
              {{ totalReviews }} {{ totalReviews === 1 ? "review" : "reviews" }}
            </span>
          </div>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script>
export default {
  name: "ReviewSummary",
  props: {
    comments: {
      type: Array,
      required: true,
      default: () => [],
    },
  },
  computed: {
    totalReviews() {
      return this.comments.filter((comment) => comment.rating).length;
    },
    averageRating() {
      if (this.totalReviews === 0) return 0;
      const sum = this.comments
        .filter((comment) => comment.rating)
        .reduce((acc, comment) => acc + comment.rating, 0);
      return sum / this.totalReviews;
    },
    ratingDistribution() {
      const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
      this.comments.forEach((comment) => {
        if (comment.rating) {
          const rounded = Math.round(comment.rating);
          if (rounded >= 1 && rounded <= 5) {
            distribution[rounded]++;
          }
        }
      });
      return distribution;
    },
  },
  methods: {
    getRatingCount(star) {
      return this.ratingDistribution[star] || 0;
    },
    getRatingPercentage(star) {
      if (this.totalReviews === 0) return 0;
      return (this.ratingDistribution[star] / this.totalReviews) * 100;
    },
  },
};
</script>
